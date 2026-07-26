import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[0.72rem] font-medium uppercase tracking-[0.22em] transition duration-500 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-gold text-ink hover:bg-champagne",
        ghost: "border border-gold/35 bg-paper/5 text-paper backdrop-blur hover:border-gold/70 hover:bg-paper/10",
        paper: "border border-gold/40 bg-ink/5 text-ink hover:bg-gold/15"
      }
    },
    defaultVariants: {
      variant: "primary"
    }
  }
);

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants>;

export function Button({ className, variant, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant }), className)} {...props} />;
}
