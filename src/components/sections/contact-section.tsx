"use client";

import { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { LocalizedText } from "@/components/localized-text";
import { useAnalytics } from "@/providers/analytics-provider";

export const ContactSection = () => {
  const analytics = useAnalytics();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    analytics.track("contact_form_submit", {
      name: formData.get("name"),
      priority: formData.get("priority")
    });
    event.currentTarget.reset();
  };

  return (
    <section id="contact" className="rounded-4xl border border-white/10 bg-gradient-to-br from-slate-900/60 to-slate-950/60 p-8">
      <LocalizedText
        text={{
          th: "จองเวลาปรึกษาทีม Holiday Command",
          en: "Reserve time with the Holiday Command"
        }}
        className="text-3xl font-semibold"
      />
      <form className="mt-6 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
        <label className="flex flex-col gap-2 text-sm text-slate-300">
          <span>ชื่อ / Name</span>
          <input
            name="name"
            required
            className="rounded-2xl border border-white/10 bg-white/5 p-3 text-white focus:border-holiday"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-300">
          <span>Work Email</span>
          <input
            name="email"
            type="email"
            required
            className="rounded-2xl border border-white/10 bg-white/5 p-3 text-white focus:border-holiday"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-300">
          <span>Priority</span>
          <select
            name="priority"
            className="rounded-2xl border border-white/10 bg-white/5 p-3 text-white focus:border-holiday"
          >
            <option value="campaign">Holiday campaign roll-out</option>
            <option value="observability">Observability + AI</option>
            <option value="experience">Experience refresh</option>
          </select>
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-300 md:row-span-2">
          <span>Context</span>
          <textarea
            name="context"
            rows={4}
            className="h-full rounded-2xl border border-white/10 bg-white/5 p-3 text-white focus:border-holiday"
          />
        </label>
        <Button type="submit" className="md:col-span-1">
          ส่งคำขอ
        </Button>
      </form>
    </section>
  );
};
