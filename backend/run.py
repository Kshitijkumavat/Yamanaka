import json
import re
import os
from http.server import HTTPServer, BaseHTTPRequestHandler
from dotenv import load_dotenv
from utils.llm import get_gemini_response
from utils.url import parse_linkedin_profile
from utils.prompt import MessagePromptGenerator

load_dotenv()

generator = MessagePromptGenerator()
DEFAULT_PLATFORMS = ["LINKEDIN", "EMAIL", "WHATSAPP", "INSTAGRAM"]


class Handler(BaseHTTPRequestHandler):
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

        content_length = int(self.headers.get("Content-Length", 0))
        body = json.loads(self.rfile.read(content_length))
        url = body.get("url")

        if not url:
            self._respond(400, {"error": "url is required"})
            return

        try:
            profile_data = parse_linkedin_profile(url, return_dict=True)
            profile_id = url.split("/in/")[-1].strip("/")
            experience_str = ", ".join(
                f"{e.get('role', '')} at {e.get('company', '')}"
                for e in profile_data.get("experience", [])
            )

            user_data = {
                "message_goal": "networking and outreach",
                "target_audience": profile_data.get("name", "the recipient"),
                "key_message": "I'd love to connect and explore opportunities together",
                "tone": "professional yet friendly",
                "call_to_action": "schedule a quick call or reply to this message",
                "sender_name": "",
                "sender_role": "",
                "relationship": "new connection",
                "context": (
                    f"Name: {profile_data.get('name', '')}. "
                    f"Headline: {profile_data.get('headline', '')}. "
                    f"About: {profile_data.get('about', '')}. "
                    f"Experience: {experience_str}."
                ),
            }

            base_prompt = generator.generate_prompt(DEFAULT_PLATFORMS, user_data)

            json_instruction = """
            CRITICAL: You must return the response as a single JSON object.
            The structure must be exactly:
            {
              "persona": {
                "name": "Full Name",
                "role": "Current Job Role",
                "seniority": "Seniority Level",
                "industry": "Industry Category",
                "tone": "Communication Tone",
                "style_hint": "One sentence about their style",
                "interests": ["Interest 1", "Interest 2"]
              },
              "outputs": {
                "EMAIL": "The generated email body",
                "LINKEDIN": "The generated LinkedIn message",
                "WHATSAPP": "The generated WhatsApp message",
                "INSTAGRAM": "The generated Instagram message"
              }
            }
            Do not include any text outside the JSON object.
            """

            prompt = base_prompt + "\n" + json_instruction
            reply_json_str = get_gemini_response(prompt)
            ai_data = json.loads(reply_json_str)

            response_data = {
                "profile": {
                    "id": profile_id,
                    "url": url,
                    "fullName": profile_data.get("name", ""),
                    "headline": profile_data.get("headline", ""),
                    "currentRole": (
                        profile_data.get("experience", [{}])[0].get("role", "")
                        if profile_data.get("experience")
                        else ""
                    ),
                    "company": (
                        profile_data.get("experience", [{}])[0].get("company", "")
                        if profile_data.get("experience")
                        else ""
                    ),
                    "location": profile_data.get("location", ""),
                    "about": profile_data.get("about", ""),
                    "experience": [
                        f"{e.get('role')} at {e.get('company')}"
                        for e in profile_data.get("experience", [])
                    ],
                    "skills": profile_data.get("skills", []),
                },
                "persona": ai_data.get("persona"),
                "outputs": ai_data.get("outputs"),
            }

            self._respond(200, response_data)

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
    print("Server running on port 8000")
    server.serve_forever()

