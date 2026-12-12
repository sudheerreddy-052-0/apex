import hashlib
import os
import secrets
import sqlite3
from datetime import datetime, timezone

DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "apex_motors.db")


def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def hash_password(password: str, salt: str | None = None) -> str:
    if salt is None:
        salt = secrets.token_hex(16)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("utf-8"), 100_000)
    return f"{salt}${dk.hex()}"


def verify_password(password: str, stored_hash: str) -> bool:
    try:
        salt, hex_hash = stored_hash.split("$", 1)
        return hash_password(password, salt) == f"{salt}${hex_hash}"
    except ValueError:
        return False


SEED_CARS = [
    # 13 Supercars
    ("Ferrari", "488 Pista", 2020, 710, "Supercar", "#b81d24", "Rosso Corsa Metallic", "340 km/h", "2.85s", "track_night"),
    ("Lamborghini", "Huracan STO", 2022, 631, "Supercar", "#1f4e79", "Blu Laufey Metallic", "310 km/h", "3.0s", "alpine_pass"),
    ("Porsche", "911 GT3 RS", 2023, 518, "Supercar", "#c0c5ce", "GT Silver Metallic", "296 km/h", "3.2s", "nurburgring"),
    ("McLaren", "765LT", 2021, 755, "Supercar", "#d47a2a", "Papaya Spark Metallic", "330 km/h", "2.7s", "neon_tunnel"),
    ("Aston Martin", "Vantage F1", 2022, 527, "Supercar", "#1d4d3e", "British Racing Green", "314 km/h", "3.5s", "silverstone"),
    ("Audi", "R8 V10 Performance", 2022, 602, "Supercar", "#4b525a", "Daytona Gray Metallic", "331 km/h", "3.1s", "autobahn"),
    ("Mercedes-AMG", "GT Black Series", 2021, 720, "Supercar", "#8d949e", "High-Tech Silver", "325 km/h", "3.1s", "track_night"),
    ("Chevrolet", "Corvette Z06", 2023, 670, "Supercar", "#a82424", "Torch Red Metallic", "312 km/h", "2.6s", "desert_highway"),
    ("Ford", "GT", 2022, 660, "Supercar", "#1e3a5f", "Liquid Blue Metallic", "347 km/h", "2.9s", "lemans_straight"),
    ("Maserati", "MC20", 2023, 621, "Supercar", "#e0e4e8", "Bianco Audace Metallic", "325 km/h", "2.9s", "monza_dawn"),
    ("Nissan", "GT-R Nismo", 2023, 600, "Supercar", "#6f7782", "Stealth Gray Metallic", "315 km/h", "2.5s", "tokyo_wangan"),
    ("Acura", "NSX Type S", 2022, 600, "Supercar", "#3c434d", "Gotham Gray Matte", "307 km/h", "2.9s", "suzuka_dusk"),
    ("Ferrari", "296 GTB", 2023, 819, "Supercar", "#9e1b20", "Rosso Imola Metallic", "330 km/h", "2.9s", "fiorano"),

    # 13 Hypercars
    ("Bugatti", "Chiron Super Sport", 2022, 1578, "Hypercar", "#1b2b44", "Nocturne Blue Metallic", "440 km/h", "2.4s", "ehra_lessien"),
    ("Koenigsegg", "Jesko Absolut", 2023, 1600, "Hypercar", "#9ea6b0", "Graphite Gray Metallic", "531 km/h", "2.5s", "salt_flats"),
    ("Pagani", "Huayra R", 2022, 850, "Hypercar", "#2c3036", "Exposed Carbon Titanium", "350 km/h", "2.8s", "monza_dawn"),
    ("Rimac", "Nevera", 2023, 1914, "Hypercar", "#29527a", "Adriatic Blue Metallic", "412 km/h", "1.85s", "coastal_cliff"),
    ("McLaren", "Speedtail", 2020, 1035, "Hypercar", "#b5bcc4", "XP Silver Metallic", "403 km/h", "2.9s", "runway_night"),
    ("Aston Martin", "Valkyrie", 2023, 1160, "Hypercar", "#1a3c34", "Verdant Jade Metallic", "355 km/h", "2.5s", "silverstone"),
    ("Ferrari", "SF90 Stradale", 2022, 986, "Hypercar", "#b01e24", "Rosso Corsa Metallic", "340 km/h", "2.5s", "fiorano"),
    ("Porsche", "918 Spyder", 2015, 887, "Hypercar", "#adb3bc", "Liquid Metal Silver", "345 km/h", "2.6s", "nurburgring"),
    ("Lotus", "Evija", 2023, 2011, "Hypercar", "#23272e", "Carbon Black Metallic", "350 km/h", "2.8s", "neon_tunnel"),
    ("Pininfarina", "Battista", 2023, 1900, "Hypercar", "#203654", "Blu Iconica Metallic", "350 km/h", "1.86s", "alpine_pass"),
    ("Gordon Murray", "T.50", 2023, 654, "Hypercar", "#8c939c", "Titanium Silver", "370 km/h", "2.8s", "track_night"),
    ("Hennessey", "Venom F5", 2023, 1817, "Hypercar", "#c9972c", "Champagne Gold Metallic", "484 km/h", "2.6s", "desert_highway"),
    ("Zenvo", "Aurora Tur", 2024, 1850, "Hypercar", "#525a65", "Gunmetal Steel", "450 km/h", "2.3s", "autobahn"),

    # 13 Formula Cars
    ("Red Bull Racing", "RB19", 2023, 1050, "Formula", "#17223b", "Obsidian Navy Metallic", "355 km/h", "2.1s", "spa_francorchamps"),
    ("Mercedes-AMG", "W14 E Performance", 2023, 1030, "Formula", "#1f2329", "Carbon Silver Arrow", "350 km/h", "2.2s", "silverstone"),
    ("Scuderia Ferrari", "SF-23", 2023, 1040, "Formula", "#a8181f", "Rosso Scuderia Metallic", "352 km/h", "2.2s", "monza_dawn"),
    ("McLaren F1", "MCL60", 2023, 1020, "Formula", "#d97324", "Papaya Chrome Metallic", "348 km/h", "2.3s", "suzuka_dusk"),
    ("Aston Martin F1", "AMR23", 2023, 1025, "Formula", "#124236", "Racing Green Metallic", "349 km/h", "2.2s", "silverstone"),
    ("Alpine F1", "A523", 2023, 1010, "Formula", "#1c4973", "Alpine Blue Metallic", "345 km/h", "2.3s", "lemans_straight"),
    ("Williams Racing", "FW45", 2023, 1015, "Formula", "#1d3866", "Gulf Metallic Blue", "346 km/h", "2.3s", "monza_dawn"),
    ("Alfa Romeo F1", "C43", 2023, 1010, "Formula", "#78141c", "Burgundy Carbon Metallic", "344 km/h", "2.3s", "spa_francorchamps"),
    ("Haas F1", "VF-23", 2023, 1005, "Formula", "#32363d", "Graphite White Metallic", "342 km/h", "2.4s", "desert_highway"),
    ("AlphaTauri", "AT04", 2023, 1012, "Formula", "#253147", "Matte Titanium Navy", "343 km/h", "2.3s", "suzuka_dusk"),
    ("Lotus", "Type 79", 1978, 475, "Formula", "#1b1d21", "John Player Gold-Black", "305 km/h", "3.1s", "track_night"),
    ("McLaren", "MP4/4", 1988, 685, "Formula", "#b52525", "Marlboro Crimson Silver", "335 km/h", "2.6s", "suzuka_dusk"),
    ("Ferrari", "F2004", 2004, 900, "Formula", "#b81d24", "Rosso Corsa Metallic", "368 km/h", "2.3s", "fiorano"),

    # 13 Off-Road Cars
    ("Ford", "F-150 Raptor R", 2023, 700, "Off-Road", "#3a424d", "Avalanche Gray Metallic", "180 km/h", "3.7s", "baja_dunes"),
    ("Ram", "1500 TRX", 2023, 702, "Off-Road", "#272b30", "Diamond Black Crystal", "190 km/h", "4.5s", "moab_canyon"),
    ("Mercedes-Benz", "G63 AMG 4x4", 2023, 577, "Off-Road", "#4c545e", "Selenite Gray Metallic", "210 km/h", "4.5s", "alpine_pass"),
    ("Jeep", "Wrangler Rubicon 392", 2023, 470, "Off-Road", "#586153", "Sarge Green Metallic", "180 km/h", "4.5s", "moab_canyon"),
    ("Land Rover", "Defender V8", 2023, 518, "Off-Road", "#333a42", "Carpathian Gray", "240 km/h", "4.9s", "scottish_highlands"),
    ("Porsche", "911 Dakar", 2023, 473, "Off-Road", "#7c848e", "Shade Green Metallic", "240 km/h", "3.4s", "sahara_dusk"),
    ("Lamborghini", "Huracan Sterrato", 2023, 602, "Off-Road", "#666b5e", "Verde Gea Metallic", "260 km/h", "3.4s", "gravel_rally"),
    ("GMC", "Hummer EV", 2023, 1000, "Off-Road", "#949ca6", "Interstellar White", "170 km/h", "3.0s", "lunar_ridge"),
    ("Rivian", "R1T Quad-Motor", 2023, 835, "Off-Road", "#2d4c43", "Forest Green Metallic", "185 km/h", "3.0s", "cascade_trail"),
    ("Toyota", "Land Cruiser 300 GR", 2023, 409, "Off-Road", "#b5bac2", "Precious White Pearl", "210 km/h", "6.7s", "dakar_stage"),
    ("INEOS", "Grenadier", 2023, 282, "Off-Road", "#48525c", "Sterling Silver Metallic", "160 km/h", "8.6s", "scottish_highlands"),
    ("Bowler", "EXR-S", 2020, 550, "Off-Road", "#232830", "Gunmetal Rally", "250 km/h", "4.2s", "gravel_rally"),
    ("Local Motors", "Rally Fighter", 2016, 430, "Off-Road", "#434952", "Titanium Desert", "210 km/h", "5.8s", "baja_dunes"),
]


def init_db():
    conn = get_connection()
    cur = conn.cursor()

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            role TEXT NOT NULL DEFAULT 'user',
            created_at TEXT NOT NULL
        )
        """
    )

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS sessions (
            token TEXT PRIMARY KEY,
            user_id INTEGER NOT NULL,
            created_at TEXT NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
        )
        """
    )

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS cars (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            brand TEXT NOT NULL,
            model TEXT NOT NULL,
            year INTEGER NOT NULL,
            hp INTEGER NOT NULL,
            category TEXT NOT NULL,
            color_hex TEXT NOT NULL,
            color_name TEXT NOT NULL,
            top_speed TEXT NOT NULL,
            zero_to_sixty TEXT NOT NULL,
            video_theme TEXT NOT NULL DEFAULT 'track_night',
            added_by TEXT NOT NULL DEFAULT 'system',
            created_at TEXT NOT NULL
        )
        """
    )

    # Seed Admin account: sudheerreddy / supra
    now = datetime.now(timezone.utc).isoformat()
    cur.execute("SELECT id FROM users WHERE username = ?", ("sudheerreddy",))
    if cur.fetchone() is None:
        cur.execute(
            "INSERT INTO users (username, password_hash, role, created_at) VALUES (?, ?, ?, ?)",
            ("sudheerreddy", hash_password("supra"), "admin", now),
        )

    # Seed 52 popular cars if empty
    cur.execute("SELECT COUNT(*) AS cnt FROM cars")
    if cur.fetchone()["cnt"] == 0:
        for car in SEED_CARS:
            cur.execute(
                """
                INSERT INTO cars (
                    brand, model, year, hp, category, color_hex, color_name,
                    top_speed, zero_to_sixty, video_theme, added_by, created_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'system', ?)
                """,
                (*car, now),
            )

    conn.commit()
    conn.close()


if __name__ == "__main__":
    init_db()
    print(f"Database initialized at {DB_PATH}")
