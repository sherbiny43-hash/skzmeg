"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  children: ReactNode;
}

const base =
  "relative inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-mono uppercase tracking-widest2 transition-all duration-300 ease-out disabled:opacity-40 disabled:cursor-not-allowed";

const variants: Record<string, string> = {
  primary:
    "bg-bone text-void hover:bg-blood hover:text-bone active:scale-[0.98]",
  secondary:
    "border border-bone/40 text-bone hover:border-bone hover:bg-bone/5 active:scale-[0.98]",
  ghost: "text-bone/70 hover:text-bone underline-offset-4 hover:underline",
};

export default function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
