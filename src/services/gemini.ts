const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export async function generatePersonaIntelligence(url: string) {
  const response = await fetch(`${API_URL}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || "Failed to contact Intelligence Engine");
  }

  const result = await response.json();

  return {
    profile: result.profile,
    persona: result.persona,
    outputs: result.outputs,
  };
}
