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
    <div className="space-y-12 py-12">
      <div className="text-center space-y-4">
        <h1 className="text-5xl md:text-7xl font-black tracking-tight text-slate-900">
          Intelligence for <span className="text-indigo-600">Outreach.</span>
        </h1>
        <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium">
          Analyze LinkedIn profiles to generate high-conversion personas and
          channel-specific messages in seconds.
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        <form onSubmit={handleSubmit(onSubmit)} className="relative group">
          <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
            <Search size={20} />
          </div>
          <input
            {...register("url")}
            placeholder="Paste LinkedIn Profile URL (e.g., linkedin.com/in/username)"
            className="w-full pl-14 pr-36 py-5 bg-white border-2 border-slate-200 rounded-2xl outline-none focus:border-indigo-600 shadow-xl shadow-slate-200/50 transition-all text-lg"
          />
          <div className="absolute inset-y-2 right-2">
            <Button
              type="submit"
              className="h-full px-8 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white"
            >
              Analyze
            </Button>
          </div>
        </form>
        {errors.url && (
          <p className="mt-3 text-red-500 text-sm font-bold ml-2">
            {errors.url.message}
          </p>
        )}
      </div>

      {historyArray.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-slate-400 font-bold uppercase tracking-widest text-xs">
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
                className="flex items-center justify-between p-5 bg-white border border-slate-200 rounded-2xl hover:border-indigo-600 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                    <User size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">
                      {item.profile.fullName}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      {item.persona.role}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  size={18}
                  className="text-slate-300 group-hover:text-indigo-600 transition-colors"
                />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
