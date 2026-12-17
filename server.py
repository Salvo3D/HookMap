#!/usr/bin/env python3
"""
Server locale per HookMap (SOLO DEMO).

Avvio:   python server.py          (porta 8000)
         python server.py 8080     (altra porta)
Poi apri: http://localhost:8000

Serve il sito (cartella HookMap) e salva gli utenti in local/users.json.
Le password sono in chiaro: usa solo password finte.
La cartella local/ e' nel .gitignore, quindi non va nel repository.
"""
import hmac
import json
import os
import sys
import threading
import uuid
from datetime import datetime
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
USERS_FILE = ROOT / "local" / "users.json"
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
LOCK = threading.Lock()

PLANS = {
    "user": {"free", "premium"},
    "business": {"business-basic", "business-pro"},
}


def find_site_dir():
    for p in ROOT.iterdir():
        if p.is_dir() and p.name.lower() == "hookmap" and (p / "index.html").exists():
            return p
    if (ROOT / "index.html").exists():
        return ROOT
    sys.exit("index.html non trovato: metti server.py accanto alla cartella HookMap.")


SITE = find_site_dir()


class ApiError(Exception):
    def __init__(self, status, message):
        super().__init__(message)
        self.status = status
        self.message = message


def load_users():
    if not USERS_FILE.exists():
        return []
    try:
        data = json.loads(USERS_FILE.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        # non sovrascrivo un file rovinato: meglio fermarsi che perdere gli utenti
        raise ApiError(500, "local/users.json non è un JSON valido: correggilo o cancellalo.")
    if not isinstance(data, list):
        raise ApiError(500, "local/users.json deve contenere una lista.")
    return data


def save_users(users):
    USERS_FILE.parent.mkdir(parents=True, exist_ok=True)
    tmp = USERS_FILE.with_suffix(".tmp")
    tmp.write_text(json.dumps(users, indent=2, ensure_ascii=False), encoding="utf-8")
    os.replace(tmp, USERS_FILE)


def public(user):
    return {k: user[k] for k in ("name", "email", "type", "plan")}


def text(payload, key, max_len):
    value = payload.get(key)
    if not isinstance(value, str):
        return ""
    return value.strip()[:max_len]


def register(payload):
    name = text(payload, "name", 80)
    email = text(payload, "email", 120).lower()
    password = payload.get("password") if isinstance(payload.get("password"), str) else ""
    kind = text(payload, "type", 20)
    plan = text(payload, "plan", 30)

    if not name:
        raise ApiError(400, "Inserisci il nome.")
    if "@" not in email or "." not in email.split("@")[-1]:
        raise ApiError(400, "Email non valida.")
    if len(password) < 4 or len(password) > 100:
        raise ApiError(400, "La password deve avere da 4 a 100 caratteri.")
    if kind not in PLANS or plan not in PLANS[kind]:
        raise ApiError(400, "Tipo di account o piano non validi.")

    with LOCK:
        users = load_users()
        if any(u.get("email") == email for u in users):
            raise ApiError(409, "Questa email è già registrata. Usa Accedi.")
        user = {
            "id": uuid.uuid4().hex[:8],
            "name": name,
            "email": email,
            "password": password,
            "type": kind,
            "plan": plan,
            "created": datetime.now().isoformat(timespec="seconds"),
        }
        users.append(user)
        save_users(users)
    return 201, public(user)


def login(payload):
    email = text(payload, "email", 120).lower()
    password = payload.get("password") if isinstance(payload.get("password"), str) else ""
    with LOCK:
        users = load_users()
    for u in users:
        if u.get("email") == email and hmac.compare_digest(str(u.get("password", "")), password):
            return 200, public(u)
    raise ApiError(401, "Email o password errate.")


ROUTES = {"/api/register": register, "/api/login": login}


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(SITE), **kwargs)

    def end_headers(self):
        # niente cache: dopo ogni modifica al codice basta ricaricare la pagina
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def send_json(self, status, data):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        route = ROUTES.get(self.path)
        try:
            if route is None:
                raise ApiError(404, "Percorso non trovato.")
            length = int(self.headers.get("Content-Length") or 0)
            if length <= 0 or length > 10_000:
                raise ApiError(400, "Richiesta non valida.")
            try:
                payload = json.loads(self.rfile.read(length))
            except json.JSONDecodeError:
                raise ApiError(400, "JSON non valido.")
            if not isinstance(payload, dict):
                raise ApiError(400, "JSON non valido.")
            status, data = route(payload)
            self.send_json(status, data)
        except ApiError as e:
            self.send_json(e.status, {"error": e.message})

    def log_message(self, fmt, *args):
        # log breve, senza mai stampare i dati inviati
        sys.stderr.write("%s %s\n" % (self.command, self.path))


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    print(f"HookMap in esecuzione su http://localhost:{PORT}  (Ctrl+C per fermare)")
    print(f"Sito: {SITE}")
    print(f"Utenti salvati in: {USERS_FILE}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer fermato.")
