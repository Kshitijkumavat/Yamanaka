import { useState } from "react";
import { OutreachOutputs, Platform } from "../../lib/types";
import {
  Mail,
  Linkedin,
  MessageCircle,
  Instagram,
  Copy,
  Check,
  Zap,
} from "lucide-react";
import { cn } from "../../lib/utils";

export function OutreachGenerator({ outputs }: { outputs: OutreachOutputs }) {
  const [activeTab, setActiveTab] = useState<Platform>("LINKEDIN");
  const [copied, setCopied] = useState(false);

  const tabs = [
    { id: "LINKEDIN" as Platform, icon: Linkedin, label: "LinkedIn" },
    { id: "EMAIL" as Platform, icon: Mail, label: "Email" },
    { id: "WHATSAPP" as Platform, icon: MessageCircle, label: "WhatsApp" },
    { id: "INSTAGRAM" as Platform, icon: Instagram, label: "Instagram" },
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(outputs[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="bg-surface border border-neutral-800 rounded-lg shadow-level1 flex flex-col h-full animate-slideUp"
      style={{ animationDelay: "0.1s" }}
    >
      <div className="flex p-2 bg-background/50 rounded-t-lg border-b border-neutral-800 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-md font-bold text-xs uppercase tracking-widest transition-all whitespace-nowrap font-mono",
              activeTab === tab.id
                ? "bg-neutral-800 text-secondary shadow-sm border border-neutral-700"
                : "text-neutral-500 hover:text-neutral-300 hover:bg-white/5",
            )}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-8 flex-1 flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-white tracking-tight font-display uppercase">
            Generated Message
          </h3>
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white rounded-md text-xs font-bold transition-all border border-neutral-700"
          >
            {copied ? (
              <Check size={14} className="text-green-500" />
            ) : (
              <Copy size={14} />
            )}
            {copied ? "Copied!" : "Copy Text"}
          </button>
        </div>

        <div className="flex-1 bg-background rounded-lg p-6 border border-neutral-800 relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-lg pointer-events-none"></div>
          <p className="text-neutral-200 font-medium leading-relaxed whitespace-pre-wrap text-lg relative z-10">
            {outputs[activeTab]}
          </p>
        </div>

        <div className="mt-6 p-4 bg-neutral-800/50 rounded-lg border border-secondary/20 flex items-start gap-3">
          <div className="p-2 bg-secondary/10 text-secondary rounded-md shrink-0 border border-secondary/20">
            <Zap size={14} />
          </div>
          <p className="text-[11px] text-neutral-400 font-medium leading-normal font-mono">
            <span className="text-secondary font-bold">PRO TIP:</span> This
            message is optimized for {activeTab.toLowerCase()} constraints and{" "}
            {activeTab === "LINKEDIN"
              ? "professional networking"
              : "direct engagement"}{" "}
            standards.
          </p>
        </div>
      </div>
    </div>
  );
}
