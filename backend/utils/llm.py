import json
import urllib.request
import os


def get_gemini_response(message):
    api_key = os.getenv("VITE_GEMINI_API_KEY")
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={api_key}"

    payload = json.dumps(
        {
            "contents": [{"parts": [{"text": message}]}],
            "generationConfig": {"responseMimeType": "application/json"},
        }
    ).encode()

    req = urllib.request.Request(
        url, data=payload, headers={"Content-Type": "application/json"}
    )
    with urllib.request.urlopen(req) as res:
        data = json.loads(res.read())

    return data["candidates"][0]["content"]["parts"][0]["text"]
