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
      <div className="flex flex-col items-center justify-center py-32 space-y-6">
        <div className="relative">
          <Loader2 size={64} className="text-indigo-600 animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 bg-indigo-100 rounded-full" />
          </div>
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-black text-slate-900">
            Building Intelligence...
          </h2>
          <p className="text-slate-500 font-medium">
            Gemini is analyzing profile patterns and tone.
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto py-20 text-center space-y-6">
        <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto">
          <AlertCircle size={40} />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-slate-900">
            Analysis Halted
          </h2>
          <p className="text-slate-500 font-medium">{error}</p>
        </div>
        <button
          onClick={fetchData}
          className="flex items-center gap-2 mx-auto px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all"
        >
          <RefreshCcw size={18} /> Retry Analysis
        </button>
      </div>
    );
  }

  const data = history[profileId];
  if (!data) return null;

  return (
    <div className="space-y-8 py-6">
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
