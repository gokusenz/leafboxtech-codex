"use client";

import { testimonials } from "@/content/site";
import { LocalizedText } from "@/components/localized-text";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

export const TestimonialsSection = () => {
  const reduced = usePrefersReducedMotion();
  const MotionBlock = reduced ? "div" : motion.div;

  return (
    <section className="space-y-6">
      <LocalizedText
        text={{
          th: "คำยืนยันจากลูกค้าที่ใช้จริง",
          en: "Voice of our winter operators"
        }}
        className="text-3xl font-semibold"
      />
      <div className="grid gap-6 md:grid-cols-2">
        {testimonials.map((testimonial, index) => (
          <MotionBlock
            key={testimonial.person}
            className="rounded-3xl border border-white/10 bg-slate-900/40 p-6"
            {...(!reduced && {
              initial: { opacity: 0, y: 12 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: index * 0.08 }
            })}
          >
            <LocalizedText text={testimonial.quote} className="text-lg" />
            <p className="mt-4 text-sm text-slate-400">
              {testimonial.person} · <LocalizedText text={testimonial.role} className="inline" />
            </p>
          </MotionBlock>
        ))}
      </div>
    </section>
  );
};
