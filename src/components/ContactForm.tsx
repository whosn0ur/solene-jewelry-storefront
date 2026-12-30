"use client";

import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Order or Sizing Question");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Please share a brief message (at least 10 characters).");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="border border-gold/40 bg-espresso p-8 space-y-4">
        <div className="w-10 h-10 rounded-full border border-gold flex items-center justify-center text-gold">
          <Check className="w-4 h-4" />
        </div>
        <h2 className="font-display text-3xl font-light text-champagne">
          Message recorded (Demo)
        </h2>
        <p className="text-sm font-light text-pale-gold-muted leading-relaxed">
          Thank you, {name.trim()}. Because this is a demo storefront, no email was
          actually dispatched. In a live deployment, this form connects straight to
          your client support inbox.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setMessage("");
          }}
          className="eyebrow text-[10px] text-gold border-b border-gold/45 pb-0.5"
        >
          Send another note
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="contact-name" className="eyebrow text-[10px] text-pale-gold-dim block mb-2">
            Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full bg-espresso/50 border border-pale-gold/25 px-4 py-3 text-sm text-champagne placeholder:text-pale-gold/35 focus:border-gold focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="eyebrow text-[10px] text-pale-gold-dim block mb-2">
            Email *
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full bg-espresso/50 border border-pale-gold/25 px-4 py-3 text-sm text-champagne placeholder:text-pale-gold/35 focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-topic" className="eyebrow text-[10px] text-pale-gold-dim block mb-2">
          Subject
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full bg-espresso border border-pale-gold/25 px-4 py-3 text-sm text-champagne focus:border-gold focus:outline-none"
        >
          <option value="Order or Sizing Question">Order or Sizing Question</option>
          <option value="Gifting & Wrapping">Gifting &amp; Wrapping</option>
          <option value="Care & Repairs">Care &amp; Repairs</option>
          <option value="Private Showroom Visit">Private Showroom Visit</option>
          <option value="Press or Wholesale">Press or Wholesale</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="eyebrow text-[10px] text-pale-gold-dim block mb-2">
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How may our atelier assist you?"
          className="w-full bg-espresso/50 border border-pale-gold/25 px-4 py-3 text-sm text-champagne placeholder:text-pale-gold/35 focus:border-gold focus:outline-none resize-none"
        />
      </div>

      {error && (
        <p role="alert" className="text-xs text-gold">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="bg-gold text-espresso hover:bg-gold-hover transition-colors px-8 py-3.5 eyebrow text-[10.5px] font-medium inline-flex items-center gap-2.5"
      >
        <span>Send Message</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}
