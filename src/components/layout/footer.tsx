"use client";

import Link from "next/link";
import { LocalizedText } from "@/components/localized-text";
import { footerCopy, footerModel } from "@/content/site";

export const Footer = () => (
  <footer className="mt-12 rounded-3xl border border-white/10 bg-slate-950/70 p-6">
    <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">LeafBox Technologies</p>
        <LocalizedText
          text={{
            th: "ทีมวิศวกรรมและ UX สำหรับมาร์เก็ตติ้งองค์กร",
            en: "Enterprise marketing engineering + UX team"
          }}
          className="text-lg font-semibold"
        />
      </div>
      <div className="text-sm text-slate-400">
        <Link href="https://leafbox.tech/privacy" className="underline">
          Privacy · คำชี้แจงความเป็นส่วนตัว
        </Link>
      </div>
    </div>
    <div className="mt-4 border-t border-white/10 pt-4 text-sm text-slate-400">
      <LocalizedText text={footerCopy} className="text-sm" />
      <p className="mt-1">
        Developed from Model{" "}
        <Link href={footerModel.link} target="_blank" rel="noreferrer" className="text-rose-200 underline">
          {footerModel.name}
        </Link>
      </p>
    </div>
  </footer>
);
