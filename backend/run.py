import json
from http.server import HTTPServer, BaseHTTPRequestHandler
from utils.llm import get_gemini_response
from utils.url import parse_linkedin_profile
from utils.prompt import MessagePromptGenerator

generator = MessagePromptGenerator()
DEFAULT_PLATFORMS = ["LINKEDIN", "EMAIL", "WHATSAPP", "INSTAGRAM"]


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
        if self.path != "/chat":
            self._respond(404, {"error": "not found"})
            return

        body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        url  = body.get("url")

        if not url:
            self._respond(400, {"error": "url is required"})
            return

        try:
            # 1. fetch LinkedIn profile
            profile = parse_linkedin_profile(url)

            # 2. build context from profile
            experience = ", ".join(
                e.get("role", "") + " at " + e.get("company", "")
                for e in profile.get("experience", [])
            )
            education = ", ".join(
                e.get("school", "") for e in profile.get("education", [])
            )
            skills = ", ".join(profile.get("skills", []))

            user_data = {
                "message_goal":    "networking and outreach",
                "target_audience": profile.get("name", "the recipient"),
                "key_message":     "I'd love to connect and explore opportunities together",
                "tone":            "professional yet friendly",
                "call_to_action":  "schedule a quick call or reply to this message",
                "sender_name":     "",
                "sender_role":     "",
                "relationship":    "new connection",
                "context": (
                    "Recipient name: " + profile.get("name", "") + ". "
                    "Headline: " + profile.get("headline", "") + ". "
                    "Location: " + profile.get("location", "") + ". "
                    "About: " + profile.get("about", "") + ". "
                    "Experience: " + experience + ". "
                    "Education: " + education + ". "
                    "Skills: " + skills + "."
                ),
            }

            # 3. generate prompt and get Gemini response
            prompt = generator.generate_prompt(DEFAULT_PLATFORMS, user_data)
            reply  = get_gemini_response(prompt)

            self._respond(200, {
                "profile":  profile,
                "messages": reply,
            })

        except (ValueError, RuntimeError) as e:
            self._respond(400, {"error": str(e)})
        except Exception as e:
            self._respond(500, {"error": str(e)})

    def _respond(self, status, data):
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(json.dumps(data).encode())

    def log_message(self, *args):
        pass


if __name__ == "__main__":
    server = HTTPServer(("0.0.0.0", 8000), Handler)
    print("Server running on http://localhost:8000")
    server.serve_forever()