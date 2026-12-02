"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { products } from "@/lib/products";
import { whatsappLink } from "@/lib/site";

const inputCls =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-navy-900 outline-none transition placeholder:text-slate-400 focus:border-brand-blue focus:bg-white focus:ring-4 focus:ring-brand-blue/10";

export function QuoteForm({ defaultProduct = "" }: { defaultProduct?: string }) {
  const [mode, setMode] = useState<"Rent" | "Buy">("Rent");
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = [
      "*New Quote Request – MHC Website*",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Product: ${data.get("product")}`,
      `Requirement: ${mode}`,
      `Area: ${data.get("area") || "-"}`,
      `Message: ${data.get("message") || "-"}`,
    ];
    // Demo: sends the enquiry to the shop's WhatsApp. Can be switched to email/CRM later.
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center py-10 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-brand-teal/15">
          <CheckCircle2 className="size-9 text-brand-teal" />
        </span>
        <h3 className="mt-5 text-xl font-extrabold text-navy-900">Thank you!</h3>
        <p className="mt-2 max-w-xs text-sm text-slate-600">
          We have received your request. Our team will call you back within 15 minutes.
        </p>
        <button onClick={() => setSent(false)} className="mt-6 text-sm font-bold text-brand-blue hover:underline">
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
        {(["Rent", "Buy"] as const).map((m) => (
          <button
            type="button"
            key={m}
            onClick={() => setMode(m)}
            className={`rounded-lg py-2.5 text-sm font-bold transition ${
              mode === m ? "bg-white text-navy-900 shadow" : "text-slate-500 hover:text-navy-900"
            }`}
          >
            I want to {m}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" required placeholder="Your name *" className={inputCls} autoComplete="name" />
        <input
          name="phone"
          required
          type="tel"
          inputMode="tel"
          pattern="[0-9+\s\-]{10,15}"
          placeholder="Mobile number *"
          className={inputCls}
          autoComplete="tel"
        />
      </div>

      <select name="product" required defaultValue={defaultProduct} className={inputCls}>
        <option value="" disabled>
          Select equipment *
        </option>
        {products.map((p) => (
          <option key={p.slug} value={p.name}>
            {p.name}
          </option>
        ))}
        <option value="Other">Other / Not sure</option>
      </select>

      <input name="area" placeholder="Your area / locality" className={inputCls} />
      <textarea
        name="message"
        rows={3}
        placeholder="Doctor's prescription, duration of rent, etc. (optional)"
        className={`${inputCls} resize-none`}
      />

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-orange to-brand-amber py-3.5 font-bold text-white shadow-lg shadow-brand-orange/30 transition hover:-translate-y-0.5 hover:shadow-brand-orange/50"
      >
        <Send className="size-4" /> Get Free Quote
      </button>
      <p className="text-center text-xs text-slate-500">We usually reply within 15 minutes · No spam, ever.</p>
    </form>
  );
}
