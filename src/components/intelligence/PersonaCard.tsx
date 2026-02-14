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
    <div className="bg-white border border-slate-200 rounded-[2rem] overflow-hidden shadow-sm sticky top-6">
      <div className="bg-indigo-600 p-8 text-white">
        <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
          <User size={32} />
        </div>
        <h2 className="text-2xl font-black tracking-tight">
          {profile.fullName}
        </h2>
        <p className="text-indigo-100 font-medium text-sm opacity-80">
          {persona.role} • {persona.seniority}
        </p>
      </div>

      <div className="p-8 space-y-8">
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-indigo-600 font-bold uppercase tracking-widest text-[10px]">
            <BrainCircuit size={14} />
            Psychographic Profile
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <p className="text-[10px] text-slate-400 font-bold uppercase">
                Tone
              </p>
              <p className="text-sm font-bold text-slate-700">{persona.tone}</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <p className="text-[10px] text-slate-400 font-bold uppercase">
                Industry
              </p>
              <p className="text-sm font-bold text-slate-700">
                {persona.industry}
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <div className="flex items-center gap-2 text-indigo-600 font-bold uppercase tracking-widest text-[10px]">
            <Target size={14} />
            Key Interests
          </div>
          <div className="flex flex-wrap gap-2">
            {persona.interests.map((interest) => (
              <span
                key={interest}
                className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full border border-indigo-100"
              >
                {interest}
              </span>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <div className="flex items-center gap-2 text-indigo-600 font-bold uppercase tracking-widest text-[10px]">
            <Zap size={14} />
            Style Hint
          </div>
          <p className="text-sm text-slate-600 font-medium leading-relaxed italic">
            "{persona.style_hint}"
          </p>
        </section>
      </div>
    </div>
  );
}
