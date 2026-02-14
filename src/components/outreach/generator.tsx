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
    <div className="bg-white border border-slate-200 rounded-[2rem] shadow-sm flex flex-col h-full">
      <div className="flex p-2 bg-slate-50 rounded-t-[2rem] border-b border-slate-200 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all whitespace-nowrap",
              activeTab === tab.id
                ? "bg-white shadow-sm text-indigo-600"
                : "text-slate-400 hover:text-slate-600",
            )}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-8 flex-1 flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-black text-slate-900 tracking-tight">
            Generated Message
          </h3>
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-xs font-bold transition-all"
          >
            {copied ? (
              <Check size={14} className="text-green-500" />
            ) : (
              <Copy size={14} />
            )}
            {copied ? "Copied!" : "Copy Text"}
          </button>
        </div>

        <div className="flex-1 bg-slate-50 rounded-2xl p-6 border border-slate-100">
          <p className="text-slate-700 font-medium leading-relaxed whitespace-pre-wrap text-lg">
            {outputs[activeTab]}
          </p>
        </div>

        <div className="mt-6 p-4 bg-indigo-50 rounded-xl border border-indigo-100 flex items-start gap-3">
          <div className="p-2 bg-indigo-600 text-white rounded-lg shrink-0">
            <Zap size={14} />
          </div>
          <p className="text-[11px] text-indigo-900 font-bold leading-normal">
            PRO TIP: This message is optimized for {activeTab.toLowerCase()}{" "}
            constraints and{" "}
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
