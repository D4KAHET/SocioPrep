from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import http.client
import os
import socket
import sys
import threading
import webbrowser

root = Path(__file__).resolve().parent
testing = '--test' in sys.argv
host = '127.0.0.1'
port = 0 if testing else 8765
os.chdir(root / 'dist')


class LocalServer(ThreadingHTTPServer):
    allow_reuse_address = False
    allow_reuse_port = False

    def server_bind(self):
        if hasattr(socket, 'SO_EXCLUSIVEADDRUSE'):
            self.socket.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
        super().server_bind()


class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()


def ready():
    conn = http.client.HTTPConnection(host, port, timeout=2)
    try:
        conn.request('GET', '/')
        response = conn.getresponse()
        return response.status == 200 and b'<title>SocioPrep' in response.read(4096)
    except (OSError, http.client.HTTPException):
        return False
    finally:
        conn.close()


def open_app():
    if ready():
        webbrowser.open(f'http://{host}:{port}/')
    else:
        webbrowser.open((root / 'SocioPrep.html').as_uri())
        if server:
            server.shutdown()


server = None
try:
    server = LocalServer((host, port), Handler)
except OSError:
    if testing:
        raise
    open_app()
    sys.exit()

with server:
    port = server.server_port
    print(f'SocioPrep http://{host}:{port}/  | Ctrl+C to stop', flush=True)
    if not testing:
        threading.Thread(target=open_app, daemon=True).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
