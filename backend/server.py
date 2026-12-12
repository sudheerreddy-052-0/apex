import json
import mimetypes
import os
import secrets
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse

from database import get_connection, hash_password, init_db, verify_password

FRONTEND_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "frontend"))


class ApexHandler(BaseHTTPRequestHandler):
    server_version = "ApexMotorsHTTP/1.0"

    def _send_json(self, status_code: int, payload: dict):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS")
        self.end_headers()
        self.wfile.write(body)

    def _read_json_body(self) -> dict | None:
        try:
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length) if length > 0 else b"{}"
            return json.loads(raw.decode("utf-8"))
        except (ValueError, UnicodeDecodeError):
            return None

    def _get_current_user(self):
        auth_header = self.headers.get("Authorization", "")
        if not auth_header.startswith("Bearer "):
            return None
        token = auth_header[7:].strip()
        if not token:
            return None
        conn = get_connection()
        row = conn.execute(
            """
            SELECT u.id, u.username, u.role
            FROM sessions s
            JOIN users u ON u.id = s.user_id
            WHERE s.token = ?
            """,
            (token,),
        ).fetchone()
        conn.close()
        return dict(row) if row else None

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS")
        self.end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if path == "/api/health":
            return self._send_json(200, {"status": "ok", "service": "Apex Motors API"})

        if path == "/api/auth/me":
            user = self._get_current_user()
            if not user:
                return self._send_json(401, {"error": "Not authenticated"})
            return self._send_json(200, {"user": user})

        if path == "/api/cars":
            conn = get_connection()
            rows = conn.execute(
                """
                SELECT id, brand, model, year, hp, category, color_hex, color_name,
                       top_speed, zero_to_sixty, video_theme, added_by, created_at
                FROM cars
                ORDER BY id ASC
                """
            ).fetchall()
            conn.close()
            return self._send_json(200, {"cars": [dict(r) for r in rows]})

        # Serve static frontend files
        self._serve_static(path)

    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path
        data = self._read_json_body()
        if data is None:
            return self._send_json(400, {"error": "Invalid JSON payload"})

        if path == "/api/auth/signup":
            username = str(data.get("username", "")).strip()
            password = str(data.get("password", ""))
            if len(username) < 3 or len(password) < 4:
                return self._send_json(
                    400,
                    {"error": "Username must be at least 3 characters and password at least 4 characters."},
                )

            conn = get_connection()
            existing = conn.execute("SELECT id FROM users WHERE username = ?", (username,)).fetchone()
            if existing:
                conn.close()
                return self._send_json(409, {"error": "Username already exists."})

            now = datetime.now(timezone.utc).isoformat()
            cur = conn.cursor()
            cur.execute(
                "INSERT INTO users (username, password_hash, role, created_at) VALUES (?, ?, 'user', ?)",
                (username, hash_password(password), now),
            )
            user_id = cur.lastrowid
            token = secrets.token_urlsafe(32)
            cur.execute(
                "INSERT INTO sessions (token, user_id, created_at) VALUES (?, ?, ?)",
                (token, user_id, now),
            )
            conn.commit()
            conn.close()
            return self._send_json(
                201,
                {
                    "token": token,
                    "user": {"id": user_id, "username": username, "role": "user"},
                },
            )

        if path == "/api/auth/login":
            username = str(data.get("username", "")).strip()
            password = str(data.get("password", ""))
            conn = get_connection()
            user = conn.execute(
                "SELECT id, username, password_hash, role FROM users WHERE username = ?",
                (username,),
            ).fetchone()
            if not user or not verify_password(password, user["password_hash"]):
                conn.close()
                return self._send_json(401, {"error": "Invalid username or password."})

            token = secrets.token_urlsafe(32)
            now = datetime.now(timezone.utc).isoformat()
            conn.execute(
                "INSERT INTO sessions (token, user_id, created_at) VALUES (?, ?, ?)",
                (token, user["id"], now),
            )
            conn.commit()
            conn.close()
            return self._send_json(
                200,
                {
                    "token": token,
                    "user": {"id": user["id"], "username": user["username"], "role": user["role"]},
                },
            )

        if path == "/api/auth/logout":
            auth_header = self.headers.get("Authorization", "")
            if auth_header.startswith("Bearer "):
                token = auth_header[7:].strip()
                conn = get_connection()
                conn.execute("DELETE FROM sessions WHERE token = ?", (token,))
                conn.commit()
                conn.close()
            return self._send_json(200, {"message": "Signed out."})

        if path == "/api/cars":
            user = self._get_current_user()
            if not user:
                return self._send_json(401, {"error": "Please sign in to add a car."})

            brand = str(data.get("brand", "")).strip()
            model = str(data.get("model", "")).strip()
            category = str(data.get("category", "Supercar")).strip()
            color_hex = str(data.get("color_hex", "#8d949e")).strip()
            color_name = str(data.get("color_name", "Titanium Metallic")).strip()
            top_speed = str(data.get("top_speed", "320 km/h")).strip()
            zero_to_sixty = str(data.get("zero_to_sixty", "2.9s")).strip()
            video_theme = str(data.get("video_theme", "track_night")).strip()

            try:
                year = int(data.get("year", 2024))
                hp = int(data.get("hp", 700))
            except (TypeError, ValueError):
                return self._send_json(400, {"error": "Year and HP must be valid numbers."})

            if not brand or not model or hp <= 0 or year < 1900:
                return self._send_json(400, {"error": "Brand, model, valid year, and positive HP are required."})

            now = datetime.now(timezone.utc).isoformat()
            conn = get_connection()
            cur = conn.cursor()
            cur.execute(
                """
                INSERT INTO cars (
                    brand, model, year, hp, category, color_hex, color_name,
                    top_speed, zero_to_sixty, video_theme, added_by, created_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    brand,
                    model,
                    year,
                    hp,
                    category,
                    color_hex,
                    color_name,
                    top_speed,
                    zero_to_sixty,
                    video_theme,
                    user["username"],
                    now,
                ),
            )
            car_id = cur.lastrowid
            conn.commit()
            row = conn.execute("SELECT * FROM cars WHERE id = ?", (car_id,)).fetchone()
            conn.close()
            return self._send_json(201, {"car": dict(row)})

        return self._send_json(404, {"error": "Endpoint not found."})

    def do_DELETE(self):
        parsed = urlparse(self.path)
        path = parsed.path
        if path.startswith("/api/cars/"):
            user = self._get_current_user()
            if not user:
                return self._send_json(401, {"error": "Authentication required."})
            try:
                car_id = int(path.split("/")[-1])
            except ValueError:
                return self._send_json(400, {"error": "Invalid car ID."})

            conn = get_connection()
            car = conn.execute("SELECT id, added_by FROM cars WHERE id = ?", (car_id,)).fetchone()
            if not car:
                conn.close()
                return self._send_json(404, {"error": "Car not found."})

            if user["role"] != "admin" and car["added_by"] != user["username"]:
                conn.close()
                return self._send_json(403, {"error": "Only admin or the creator can delete this car."})

            conn.execute("DELETE FROM cars WHERE id = ?", (car_id,))
            conn.commit()
            conn.close()
            return self._send_json(200, {"deleted": car_id})

        return self._send_json(404, {"error": "Endpoint not found."})

    def _serve_static(self, req_path: str):
        if req_path == "/" or req_path == "":
            req_path = "/index.html"
        safe_path = os.path.normpath(req_path.lstrip("/"))
        full_path = os.path.abspath(os.path.join(FRONTEND_DIR, safe_path))
        if not full_path.startswith(FRONTEND_DIR) or not os.path.isfile(full_path):
            self.send_error(404, "File not found")
            return

        mime_type, _ = mimetypes.guess_type(full_path)
        with open(full_path, "rb") as f:
            content = f.read()
        self.send_response(200)
        self.send_header("Content-Type", mime_type or "application/octet-stream")
        self.send_header("Content-Length", str(len(content)))
        self.end_headers()
        self.wfile.write(content)


def run_server(host: str = "127.0.0.1", port: int = 8000):
    init_db()
    server = ThreadingHTTPServer((host, port), ApexHandler)
    print(f"Apex Motors server running at http://{host}:{port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server...")
        server.server_close()


if __name__ == "__main__":
    run_server()
