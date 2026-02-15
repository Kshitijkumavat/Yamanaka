import re
import json
import requests
from bs4 import BeautifulSoup
from urllib.parse import urlparse


def validate_linkedin_url(url: str) -> str:
    url = url.strip()
    if url.startswith("/in/") or url.startswith("in/"):
        url = "https://www.linkedin.com/" + url.lstrip("/")
    if not url.startswith("http"):
        url = "https://" + url
    parsed = urlparse(url)
    if "linkedin.com" not in parsed.netloc:
        raise ValueError(f"Not a LinkedIn URL: {url!r}")
    if not re.match(r"^/in/[^/]+/?$", parsed.path):
        raise ValueError(
            f"URL must point to a profile (/in/<username>), got: {parsed.path!r}"
        )
    username = parsed.path.strip("/").split("/")[-1]
    return f"https://www.linkedin.com/in/{username}/"


def _get(tag) -> str:
    return tag.get_text(separator=" ", strip=True) if tag else ""


def _parse(html: str) -> dict:
    soup = BeautifulSoup(html, "html.parser")
    d = {
        "name": "",
        "headline": "",
        "location": "",
        "about": "",
        "experience": [],
        "education": [],
        "skills": [],
    }

    og = lambda prop: (soup.find("meta", property=prop) or {}).get("content", "")

    for tag in soup.find_all("script", type="application/ld+json"):
        try:
            ld = json.loads(tag.string or "")
            if isinstance(ld, dict) and ld.get("@type") == "Person":
                d["name"] = ld.get("name", "")
                d["headline"] = ld.get("jobTitle", "")
                d["location"] = ld.get("address", {}).get("addressLocality", "")
                d["about"] = ld.get("description", "")
                d["experience"] = [
                    {"company": w.get("name", ""), "role": w.get("jobTitle", "")}
                    for w in ld.get("worksFor", [])
                ]
                d["education"] = [
                    {"school": e.get("name", "") if isinstance(e, dict) else str(e)}
                    for e in ld.get("alumniOf", [])
                ]
        except (json.JSONDecodeError, AttributeError):
            pass

    def first(selectors):
        for s in selectors:
            t = soup.select_one(s)
            if t:
                return _get(t)
        return ""

    if not d["name"]:
        d["name"] = first(["h1.top-card-layout__title", "h1.text-heading-xlarge", "h1"])
    if not d["headline"]:
        d["headline"] = first(
            [".top-card-layout__headline", ".text-body-medium.break-words"]
        )
    if not d["location"]:
        d["location"] = first([".top-card__subline-item", ".profile-info-subheader"])
    if not d["about"]:
        d["about"] = first([".summary", ".core-section-container__content p"])

    if not d["name"] and og("og:title"):
        d["name"] = og("og:title").split("|")[0].split(" - ")[0].strip()
    if not d["headline"] and og("og:title"):
        parts = og("og:title").split("|")[0].split(" - ")
        if len(parts) > 1:
            d["headline"] = parts[1].strip()
    if not d["about"]:
        d["about"] = og("og:description")

    d["skills"] = list(
        dict.fromkeys(
            _get(t) for t in soup.select(".pv-skill-category-entity__name") if _get(t)
        )
    )
    return d


def _to_string(d: dict) -> str:
    lines = []
    for k in ["name", "headline", "location"]:
        if d.get(k):
            lines.append(f"{k:<12} {d[k]}")
    if d.get("about"):
        lines += ["", "ABOUT", d["about"]]
    if d.get("experience"):
        lines += ["", "EXPERIENCE"]
        for i, e in enumerate(d["experience"], 1):
            lines.append(f"  {i}. {e.get('role', '')} @ {e.get('company', '')}")
    if d.get("education"):
        lines += ["", "EDUCATION"]
        for i, e in enumerate(d["education"], 1):
            lines.append(f"  {i}. {e.get('school', '')}")
    if d.get("skills"):
        lines += ["", "SKILLS", "  " + ", ".join(d["skills"])]
    return "\n".join(lines)


def parse_linkedin_profile(url: str, *, timeout: int = 10, return_dict: bool = False):
    canonical = validate_linkedin_url(url)
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/122.0.0.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9",
    }
    try:
        r = requests.get(
            canonical, headers=headers, timeout=timeout, allow_redirects=True
        )
    except requests.exceptions.Timeout:
        raise RuntimeError(f"Timed out after {timeout}s")
    except requests.exceptions.ConnectionError as e:
        raise RuntimeError(f"Connection error: {e}")

    if r.status_code == 999:
        raise RuntimeError("LinkedIn blocked the request (HTTP 999)")
    if r.status_code == 404:
        raise RuntimeError(f"Profile not found: {canonical}")
    if r.status_code != 200:
        raise RuntimeError(f"HTTP {r.status_code}: {canonical}")

    profile = _parse(r.text)
    return profile if return_dict else _to_string(profile)


if __name__ == "__main__":
    import sys

    if len(sys.argv) < 2:
        print("Usage: python linkedin_parser.py <linkedin_url>")
        sys.exit(1)
    try:
        print(parse_linkedin_profile(sys.argv[1]))
    except (ValueError, RuntimeError) as e:
        print(f"[ERROR] {e}", file=sys.stderr)
        sys.exit(1)

