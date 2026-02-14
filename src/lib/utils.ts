import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function extractProfileId(url: string): string {
  try {
    const parts = url.split("/in/")[1].split("/");
    return parts[0] || Math.random().toString(36).substring(7);
  } catch {
    return Math.random().toString(36).substring(7);
  }
}

export function cleanText(text: string): string {
  return text.replace(/<[^>]*>?/gm, "").trim();
}
