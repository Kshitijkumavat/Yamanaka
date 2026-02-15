import { createFileRoute, useSearch } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { generatePersonaIntelligence } from "../../services/gemini";
import { useIntelligenceStore } from "../../lib/store";
import { LinkedInProfile, ProfileIntelligence } from "../../lib/types";
import { Loader2, AlertCircle, RefreshCcw } from "lucide-react";
import { PersonaCard } from "../../components/intelligence/PersonaCard";
import { OutreachGenerator } from "../../components/outreach/generator";

export const Route = createFileRoute("/profile/$profileId")({
  component: ProfileResult,
});

function ProfileResult() {
  const { profileId } = Route.useParams();
  const { url } = useSearch({ from: "/profile/$profileId" }) as { url: string };
  const { history, saveIntelligence } = useIntelligenceStore();

  const [loading, setLoading] = useState(!history[profileId]);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      const mockProfile: LinkedInProfile = {
        id: profileId,
        url: url,
        fullName: profileId.replace(/-/g, " ").toUpperCase(),
        headline: "Professional at Industry",
        currentRole: "Lead",
        company: "Global Corp",
        location: "Remote",
        about: "Experienced professional focused on growth and innovation.",
        experience: ["Senior Manager", "Specialist"],
        skills: ["Strategy", "Leadership"],
      };

      const result = await generatePersonaIntelligence(mockProfile);

      const intelligence: ProfileIntelligence = {
        profile: mockProfile,
        persona: result.persona,
        outputs: result.outputs,
        timestamp: Date.now(),
      };

      saveIntelligence(profileId, intelligence);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analysis failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!history[profileId]) fetchData();
  }, [profileId]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 space-y-8 animate-fadeIn relative z-10">
        <div className="relative">
          <Loader2 size={64} className="text-primary animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 bg-secondary/20 rounded-full blur-md" />
          </div>
        </div>
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold text-white font-display uppercase tracking-wide">
            Building Intelligence...
          </h2>
          <p className="text-neutral-500 font-mono text-sm">
            AI is analyzing profile patterns and tone.
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto py-20 text-center space-y-8 animate-fadeIn relative z-10">
        <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto border border-primary/20">
          <AlertCircle size={40} />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white font-display uppercase">
            Analysis Halted
          </h2>
          <p className="text-neutral-400 font-medium">{error}</p>
        </div>
        <button
          onClick={fetchData}
          className="flex items-center gap-2 mx-auto px-6 py-3 bg-neutral-800 text-white rounded-lg font-bold hover:bg-neutral-700 transition-all border border-neutral-700 font-display uppercase tracking-wider"
        >
          <RefreshCcw size={18} /> Retry Analysis
        </button>
      </div>
    );
  }

  const data = history[profileId];
  if (!data) return null;

  return (
    <div className="space-y-8 py-6 relative z-10">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/3">
          <PersonaCard persona={data.persona} profile={data.profile} />
        </div>
        <div className="md:w-2/3">
          <OutreachGenerator outputs={data.outputs} />
        </div>
      </div>
    </div>
  );
}
