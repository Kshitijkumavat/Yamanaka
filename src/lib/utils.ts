import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateId() {
  return Math.random().toString(36).substring(2, 9);
}

export function formatCurrency(amount: number, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency === "₹" ? "INR" : "USD",
    currencyDisplay: "narrowSymbol",
  })
    .format(amount)
    .replace("US$", "$")
    .replace("INR", "₹");
}
