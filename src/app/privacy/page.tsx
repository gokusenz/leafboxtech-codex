import { LocalizedText } from "@/components/localized-text";

const PrivacyPage = () => (
  <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-8">
    <LocalizedText
      text={{
        th: "นโยบายความเป็นส่วนตัว",
        en: "Privacy Notice"
      }}
      className="text-3xl font-semibold"
    />
    <LocalizedText
      text={{
        th: "เราเก็บข้อมูลการคลิก CTA, แบบฟอร์ม, และการสลับธีมเพื่อปรับปรุงประสบการณ์ โดยไม่จัดเก็บข้อมูลส่วนบุคคลโดยไม่ได้รับความยินยอม.",
        en: "We collect CTA clicks, form submissions, and theme toggles to improve the experience, without storing personally identifiable data unless you consent."
      }}
      className="text-base text-slate-300"
    />
    <LocalizedText
      text={{
        th: "รายละเอียดฉบับเต็มจะส่งให้ลูกค้าในสัญญาและพร้อมจัดทำเอกสาร DPA ตามคำขอ.",
        en: "Full details are shared via customer agreements and DPAs upon request."
      }}
    />
  </div>
);

export default PrivacyPage;
