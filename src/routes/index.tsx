import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { linkedinUrlSchema, LinkedInUrlForm } from "../lib/schemas";
import { useIntelligenceStore } from "../lib/store";
import { extractProfileId } from "../lib/utils";
import { Search, History, ArrowRight, User } from "lucide-react";
import { Button } from "../components/ui/Button";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const navigate = useNavigate();
  const history = useIntelligenceStore((state) => state.history);
  const historyArray = Object.values(history).sort(
    (a, b) => b.timestamp - a.timestamp,
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LinkedInUrlForm>({
    resolver: zodResolver(linkedinUrlSchema),
  });

  const onSubmit = (data: LinkedInUrlForm) => {
    const id = extractProfileId(data.url);
    navigate({
      to: "/profile/$profileId",
      params: { profileId: id },
      search: { url: data.url },
    });
  };

  return (
    <div className="space-y-16 py-16 animate-fadeIn relative z-10">
      <div className="text-center space-y-6">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white uppercase font-display leading-[0.9]">
          Intelligence for <span className="text-primary">Outreach.</span>
        </h1>
        <p className="text-neutral-300 text-lg max-w-2xl mx-auto font-light leading-relaxed">
          Analyze LinkedIn profiles to generate high-conversion personas and
          channel-specific messages in seconds.
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        <form onSubmit={handleSubmit(onSubmit)} className="relative group">
          <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-neutral-500 group-focus-within:text-secondary transition-colors">
            <Search size={20} />
          </div>
          <input
            {...register("url")}
            placeholder="Paste LinkedIn Profile URL"
            className="w-full pl-14 pr-36 py-5 bg-surface/50 backdrop-blur-sm border border-neutral-700 rounded-lg outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/50 shadow-level2 transition-all text-lg text-white placeholder:text-neutral-500"
          />
          <div className="absolute inset-y-2 right-2">
            <Button
              type="submit"
              className="h-full px-8 rounded-md bg-primary hover:bg-primary-700 text-white font-display uppercase tracking-wider"
            >
              Analyze
            </Button>
          </div>
        </form>
        {errors.url && (
          <p className="mt-3 text-primary text-sm font-bold ml-2 font-mono">
            {errors.url.message}
          </p>
        )}
      </div>

      {historyArray.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-neutral-500 font-bold uppercase tracking-widest text-xs font-mono">
            <History size={14} />
            Recent Analysis
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {historyArray.slice(0, 4).map((item) => (
              <Link
                key={item.profile.id}
                to="/profile/$profileId"
                params={{ profileId: item.profile.id }}
                search={{ url: item.profile.url }}
                className="flex items-center justify-between p-5 bg-surface/40 backdrop-blur-sm border border-neutral-800 rounded-lg hover:border-primary hover:shadow-glow transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-neutral-800 rounded-md flex items-center justify-center text-neutral-500 group-hover:bg-primary group-hover:text-white transition-colors">
                    <User size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white font-display text-lg">
                      {item.profile.fullName}
                    </h3>
                    <p className="text-xs text-secondary font-mono">
                      {item.persona.role}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  size={18}
                  className="text-neutral-500 group-hover:text-primary transition-colors"
                />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
