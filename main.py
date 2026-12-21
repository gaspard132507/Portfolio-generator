from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


HOST = "0.0.0.0"
PORT = 3000
WEBSITE_DIR = Path(__file__).parent / "Website"


def main() -> None:
    handler = partial(SimpleHTTPRequestHandler, directory=str(WEBSITE_DIR))
    server = ThreadingHTTPServer((HOST, PORT), handler)
    print(f"Site disponible sur http://localhost:{PORT}")

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nArrêt du serveur.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
