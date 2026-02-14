export type Platform = "EMAIL" | "LINKEDIN" | "WHATSAPP" | "INSTAGRAM";

export interface LinkedInProfile {
  id: string;
  url: string;
  fullName: string;
  headline: string;
  currentRole: string;
  company: string;
  location: string;
  about: string;
  experience: string[];
  skills: string[];
}

export interface Persona {
  name: string;
  role: string;
  seniority: string;
  industry: string;
  tone: string;
  style_hint: string;
  interests: string[];
}

export interface OutreachOutputs {
  EMAIL: string;
  LINKEDIN: string;
  WHATSAPP: string;
  INSTAGRAM: string;
}

export interface ProfileIntelligence {
  profile: LinkedInProfile;
  persona: Persona;
  outputs: OutreachOutputs;
  timestamp: number;
}
