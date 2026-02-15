import { Persona, LinkedInProfile } from "../../lib/types";
import { User, Target, Zap, BrainCircuit } from "lucide-react";

export function PersonaCard({
  persona,
  profile,
}: {
  persona: Persona;
  profile: LinkedInProfile;
}) {
  return (
    <div className="bg-surface border border-neutral-800 rounded-lg overflow-hidden shadow-level1 sticky top-24 animate-slideUp">
      <div className="bg-primary p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
        <div className="w-16 h-16 bg-black/20 rounded-lg flex items-center justify-center mb-4 backdrop-blur-sm border border-white/10">
          <User size={32} />
        </div>
        <h2 className="text-3xl font-bold tracking-tight font-display uppercase">
          {profile.fullName}
        </h2>
        <p className="text-white/80 font-mono text-xs mt-1">
          {persona.role} • {persona.seniority}
        </p>
      </div>

      <div className="p-8 space-y-8">
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-[10px] font-mono">
            <BrainCircuit size={14} />
            Psychographic Profile
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 bg-background rounded-lg border border-neutral-800">
              <p className="text-[10px] text-neutral-500 font-bold uppercase mb-1">
                Tone
              </p>
              <p className="text-sm font-bold text-neutral-200">
                {persona.tone}
              </p>
            </div>
            <div className="p-4 bg-background rounded-lg border border-neutral-800">
              <p className="text-[10px] text-neutral-500 font-bold uppercase mb-1">
                Industry
              </p>
              <p className="text-sm font-bold text-neutral-200">
                {persona.industry}
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-[10px] font-mono">
            <Target size={14} />
            Key Interests
          </div>
          <div className="flex flex-wrap gap-2">
            {persona.interests.map((interest) => (
              <span
                key={interest}
                className="px-3 py-1.5 bg-neutral-800 text-secondary text-xs font-bold rounded-md border border-neutral-700"
              >
                {interest}
              </span>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-[10px] font-mono">
            <Zap size={14} />
            Style Hint
          </div>
          <p className="text-sm text-neutral-400 font-medium leading-relaxed italic border-l-2 border-secondary pl-4">
            "{persona.style_hint}"
          </p>
        </section>
      </div>
    </div>
  );
}
