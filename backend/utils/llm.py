import json
import urllib.request
from http.server import BaseHTTPRequestHandler, HTTPServer

GEMINI_API_KEY = "AIzaSyAEnikH1ZcddUmv6R5LY79TpXlmtV8KmWw"
GEMINI_URL = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={GEMINI_API_KEY}"

def get_gemini_response(message):
    payload = json.dumps({"contents": [{"parts": [{"text": message}]}]}).encode()
    req = urllib.request.Request(GEMINI_URL, data=payload, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req) as res:
        data = json.loads(res.read())
    return data["candidates"][0]["content"]["parts"][0]["text"]

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        self._respond(200, {"status": "ok"})

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_POST(self):
        if self.path == "/chat":
            body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
            message = body.get("message")

            if not message:
                self._respond(400, {"error": "Message is required"})
                return

            try:
                reply = get_gemini_response(message)
                self._respond(200, {"user": message, "response": reply})
            except Exception as e:
                self._respond(500, {"error": str(e)})
        else:
            self._respond(404, {"error": "Not found"})

    def _respond(self, status, data):
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(json.dumps(data).encode())

    def log_message(self, *args): pass  # silence default logs

if __name__ == "__main__":
    print("Server running on http://localhost:5000")
    HTTPServer(("", 5000), Handler).serve_forever()