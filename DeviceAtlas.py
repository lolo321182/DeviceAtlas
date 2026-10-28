"""Run DeviceAtlas with the Python standard library."""
import sys
import threading
import webbrowser
from atlas.server import AtlasServer


def main():
    server = AtlasServer()
    # The capability is carried only in the browser fragment, never exposed by
    # the HTTP index or printed to the console. Fragments are not sent in HTTP.
    url = f"http://127.0.0.1:{server.server_address[1]}/#token={server.token}"
    print("DeviceAtlas est prêt. L'interface va s'ouvrir dans votre navigateur.", flush=True)
    print("Conservez cette fenêtre ouverte pendant l'utilisation. Fermez-la pour arrêter l'application.", flush=True)
    if "--no-browser" not in sys.argv:
        threading.Timer(0.35, lambda: webbrowser.open(url)).start()
    try: server.serve_forever(poll_interval=0.3)
    except KeyboardInterrupt: pass
    finally: server.server_close()


if __name__ == "__main__": main()
