"use client";

import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

interface NewsletterFormProps {
  variant?: "dark" | "light";
  compact?: boolean;
}

export function NewsletterForm({ variant = "dark", compact = false }: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [message, setMessage] = useState("");

  const isLight = variant === "light";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    setStatus("success");
    setMessage("Thank you — your email is noted for this demo showcase.");
    setEmail("");
  };

  if (status === "success") {
    return (
      <div
        className={`flex items-center gap-3 py-3 border-b ${
          isLight
            ? "border-espresso/30 text-espresso"
            : "border-gold/45 text-pale-gold"
        }`}
      >
        <Check className={`w-4 h-4 shrink-0 ${isLight ? "text-brown" : "text-gold"}`} />
        <p className="text-sm">{message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <div
        className={`flex items-center gap-3 border-b pb-2.5 transition-colors ${
          isLight
            ? "border-espresso/30 focus-within:border-espresso"
            : "border-pale-gold/30 focus-within:border-gold"
        }`}
      >
        <label htmlFor={compact ? "footer-newsletter" : "home-newsletter"} className="sr-only">
          Email address
        </label>
        <input
          id={compact ? "footer-newsletter" : "home-newsletter"}
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder="Your email address"
          className={`flex-1 min-w-0 bg-transparent text-sm focus:outline-none ${
            isLight
              ? "text-espresso placeholder:text-espresso/50"
              : "text-champagne placeholder:text-pale-gold/45"
          }`}
        />
        <button
          type="submit"
          aria-label="Subscribe to newsletter"
          className={`inline-flex items-center gap-2 eyebrow text-[10px] shrink-0 transition-colors ${
            isLight
              ? "text-espresso hover:text-brown"
              : "text-pale-gold hover:text-gold"
          }`}
        >
          {!compact && <span>Subscribe</span>}
          <ArrowRight className="w-4 h-4 stroke-[1.35]" />
        </button>
      </div>
      {status === "error" && (
        <p
          role="alert"
          className={`mt-2 text-xs ${isLight ? "text-brown-dark" : "text-gold"}`}
        >
          {message}
        </p>
      )}
    </form>
  );
}
