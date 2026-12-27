"use client";

import { useState } from "react";
import { whatsappUrl } from "@/lib/site";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-blue";

export default function EnquiryForm() {
  const [parentName, setParentName] = useState("");
  const [childClass, setChildClass] = useState("Primary");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = [
      "Hi, I saw the school sample website and I want one for my school.",
      "",
      `Parent name: ${parentName}`,
      `Class my child is entering: ${childClass}`,
      `My phone / WhatsApp: ${phone}`,
      message ? `Message: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
      <label className="grid gap-1.5 text-sm font-medium text-foreground">
        Parent name
        <input
          required
          value={parentName}
          onChange={(e) => setParentName(e.target.value)}
          placeholder="e.g. Mrs Efe Okonkwo"
          className={inputClass}
        />
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-foreground">
        Class your child is entering
        <select
          value={childClass}
          onChange={(e) => setChildClass(e.target.value)}
          className={inputClass}
        >
          <option>Nursery</option>
          <option>Primary</option>
          <option>JSS</option>
          <option>SSS</option>
        </select>
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-foreground">
        Your phone / WhatsApp number
        <input
          required
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="e.g. 0803 000 0000"
          className={inputClass}
        />
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-foreground">
        Message (optional)
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Fees, bus route, school visit..."
          className={inputClass}
        />
      </label>
      <button
        type="submit"
        className="rounded-full border border-blue bg-blue px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-700 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue/25 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:col-span-2 sm:justify-self-start"
      >
        Send enquiry on WhatsApp
      </button>
      <p className="text-xs text-foreground/50 sm:col-span-2">
        Submitting opens WhatsApp with your details filled in. Nothing is sent
        until you press send there.
      </p>
    </form>
  );
}
