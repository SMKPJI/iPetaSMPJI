#!/usr/bin/env python3
"""Pelayan tempatan dengan simpanan & sync langsung untuk Pelan Sekolah 3D."""
import http.server
import json
import os
import socketserver
import tempfile
from datetime import datetime, timezone

PORT = 8091
DIR = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(DIR, "data_overrides.json")
KOD_SUNTING = os.environ.get("KOD_SUNTING", "web0228")


def muat_data():
    if not os.path.exists(DATA_FILE):
        return {"blok": {}, "bilik": {}, "lain": {}, "dikemaskini": None}
    try:
        with open(DATA_FILE, "r", encoding="utf-8") as f:
            raw = json.load(f)
        return {
            "blok": raw.get("blok", {}) if isinstance(raw.get("blok"), dict) else {},
            "bilik": raw.get("bilik", {}) if isinstance(raw.get("bilik"), dict) else {},
            "lain": raw.get("lain", {}) if isinstance(raw.get("lain"), dict) else {},
            "dikemaskini": raw.get("dikemaskini"),
        }
    except Exception:
        return {"blok": {}, "bilik": {}, "lain": {}, "dikemaskini": None}


def simpan_data(data):
    data["dikemaskini"] = datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds")
    fd, tmp_path = tempfile.mkstemp(prefix="pelan_", suffix=".json", dir=DIR)
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
        os.replace(tmp_path, DATA_FILE)
    finally:
        if os.path.exists(tmp_path):
            try:
                os.remove(tmp_path)
            except OSError:
                pass
    return data


class PelanHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIR, **kwargs)

    def _hantar_json(self, status, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _baca_json(self):
        length = int(self.headers.get("Content-Length", "0") or "0")
        if length <= 0 or length > 200_000:
            return None
        try:
            return json.loads(self.rfile.read(length).decode("utf-8"))
        except Exception:
            return None

    def do_GET(self):
        path = self.path.split("?", 1)[0]
        if path == "/api/nama":
            return self._hantar_json(200, {"ok": True, "data": muat_data()})
        return super().do_GET()

    def do_POST(self):
        path = self.path.split("?", 1)[0]
        payload = self._baca_json()
        if payload is None:
            return self._hantar_json(400, {"ok": False, "ralat": "Data tidak sah."})

        kod = str(payload.get("kod", "")).strip()
        if kod != KOD_SUNTING:
            return self._hantar_json(403, {"ok": False, "ralat": "Kod sunting tidak sah."})

        if path == "/api/semak-kod":
            return self._hantar_json(200, {"ok": True})

        if path == "/api/nama":
            jenis = str(payload.get("jenis", "")).strip()
            kunci = str(payload.get("kunci", "")).strip()
            nama = str(payload.get("nama", "")).strip()
            if jenis not in ("blok", "bilik", "lain") or not kunci or not nama:
                return self._hantar_json(400, {"ok": False, "ralat": "Maklumat tidak lengkap."})
            if len(nama) > 80:
                return self._hantar_json(400, {"ok": False, "ralat": "Nama terlalu panjang (maks 80 aksara)."})
            data = muat_data()
            data[jenis][kunci] = nama
            simpan_data(data)
            return self._hantar_json(200, {"ok": True, "data": data})

        if path == "/api/reset":
            data = simpan_data({"blok": {}, "bilik": {}, "lain": {}})
            return self._hantar_json(200, {"ok": True, "data": data})

        return self._hantar_json(404, {"ok": False, "ralat": "Laluan tidak ditemui."})

    def end_headers(self):
        if self.path.endswith((".html", ".js", ".css")):
            self.send_header("Cache-Control", "no-store")
        super().end_headers()


if __name__ == "__main__":
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.ThreadingTCPServer(("0.0.0.0", PORT), PelanHandler) as httpd:
        print(f"Pelan Sekolah 3D berjalan di http://localhost:{PORT}/")
        httpd.serve_forever()
