import { personaResponseSchema } from "../lib/schemas";
import { LinkedInProfile } from "../lib/types";

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${GEMINI_API_KEY}`;

export async function generatePersonaIntelligence(profile: LinkedInProfile) {
  const prompt = `
    Analyze this LinkedIn profile and generate a persona and outreach messages.

    Profile Data:
    Name: ${profile.fullName}
    Headline: ${profile.headline}
    Role: ${profile.currentRole} at ${profile.company}
    About: ${profile.about}
    Experience: ${profile.experience.join(", ")}
    Skills: ${profile.skills.join(", ")}

    Return a JSON object strictly following this schema:
    {
      "persona": {
        "name": "string",
        "role": "string",
        "seniority": "string",
        "industry": "string",
        "tone": "string",
        "style_hint": "string",
        "interests": ["string"]
      },
      "outputs": {
        "EMAIL": "professional email outreach",
        "LINKEDIN": "personalized connection request",
        "WHATSAPP": "casual but professional short message",
        "INSTAGRAM": "highly visual/lifestyle oriented outreach"
      }
    }

    Ensure no hallucinated facts. Focus on the CTA of "exploring synergies".
  `;

  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json" },
    }),
  });

  if (!response.ok) throw new Error("Failed to contact Intelligence Engine");

  const result = await response.json();
  const rawJson = JSON.parse(result.candidates[0].content.parts[0].text);

  return personaResponseSchema.parse(rawJson);
}
