"""
SIH26024 — 1-Click Python ML & Live Sync Server Launcher
Runs the CoalGov Python ML server on port 8000.
"""
import sys
import os
import subprocess

def main():
    backend_dir = os.path.dirname(os.path.abspath(__file__))
    server_script = os.path.join(backend_dir, "server.py")
    
    print("=" * 60)
    print("  COALGOV (SIH26024) — AI ML & LIVE SYNC BACKEND LAUNCHER")
    print("=" * 60)
    print(f"Launching {server_script} on port 8000...\n")
    
    try:
        subprocess.run([sys.executable, server_script, "8000"], check=True)
    except KeyboardInterrupt:
        print("\nServer stopped gracefully.")
    except Exception as e:
        print(f"Server exited with error: {e}")

if __name__ == '__main__':
    main()
