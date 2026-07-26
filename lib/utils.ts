import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTwoDigits(value: number) {
  return String(Math.max(0, value)).padStart(2, "0");
}
