import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn("h-12 w-full border border-gold/30 bg-paper/90 px-4 text-ink placeholder:text-ink/45 focus:border-gold", className)}
      {...props}
    />
  );
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn("min-h-28 w-full resize-y border border-gold/30 bg-paper/90 px-4 py-3 text-ink placeholder:text-ink/45 focus:border-gold", className)}
      {...props}
    />
  );
}
