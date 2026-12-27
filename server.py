import json
import mimetypes
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import quote, unquote, urlparse

ROOT = os.path.abspath(os.path.dirname(__file__))
PORT = 8795

def audio_dirs():
    candidates = [
        os.path.join(ROOT, "audio"),
        r"C:\PogneAudio",
        os.path.expanduser(r"~\Music\audio"),
    ]
    return [p for p in candidates if os.path.isdir(p)]

def audio_list():
    result = []
    for folder in audio_dirs():
        for base, _, names in os.walk(folder):
            for name in names:
                if not name.lower().endswith((".mp3", ".wav", ".m4a", ".ogg", ".webm")):
                    continue
                full = os.path.join(base, name)
                rel = os.path.relpath(full, folder).replace(os.sep, "/")
                result.append({"name": name, "url": "/audio/" + quote(rel, safe="/-._~()'!,$&+;=@")})
    result.sort(key=lambda x: x["name"].casefold())
    return result

class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        path = unquote(urlparse(self.path).path)
        if path == "/api/audio":
            data = json.dumps(audio_list(), ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return
        if path.startswith("/audio/"):
            rel = path[len("/audio/"):].lstrip("/")
            for folder in audio_dirs():
                candidate = os.path.abspath(os.path.join(folder, rel.replace("/", os.sep)))
                if os.path.commonpath([candidate, os.path.abspath(folder)]) != os.path.abspath(folder):
                    continue
                if os.path.isfile(candidate):
                    self.send_response(200)
                    self.send_header("Content-Type", mimetypes.guess_type(candidate)[0] or "application/octet-stream")
                    self.send_header("Content-Length", str(os.path.getsize(candidate)))
                    self.end_headers()
                    with open(candidate, "rb") as stream:
                        while True:
                            chunk = stream.read(1024 * 1024)
                            if not chunk:
                                break
                            self.wfile.write(chunk)
                    return
            self.send_error(404, "Audio introuvable")
            return
        return super().do_GET()

if __name__ == "__main__":
    print("Pogne le mic! est ouvert sur http://localhost:%d/index.html" % PORT)
    print("Dossiers audio surveilles:", ", ".join(audio_dirs()) or "aucun pour le moment")
    ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
