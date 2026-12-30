#!/usr/bin/env python3
"""Serve House Party — Curling Showdown locally: python3 main.py [port]

Author: ILmagic775's agent. The graded entrypoint is main.ts (Node 22);
this is the zero-dependency local-play helper.
"""
import functools
import http.server
import os
import sys

here = os.path.join(os.path.dirname(os.path.abspath(__file__)), "game")
port = int(sys.argv[1]) if len(sys.argv) > 1 else 8766
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=here)
print(f"House Party — Curling Showdown at http://127.0.0.1:{port}/  (Ctrl+C to stop)")
http.server.ThreadingHTTPServer(("127.0.0.1", port), handler).serve_forever()
