export type Localized = {
  th: string;
  en: string;
};

export type NavItem = {
  id: string;
  href: string;
  label: Localized;
};

export type Feature = {
  id: string;
  label: Localized;
  description: Localized;
  badge: string;
  icon: string;
  fallbackIcon: string;
};

export type Industry = {
  name: Localized;
  summary: Localized;
};

export type CaseStudy = {
  client: string;
  title: Localized;
  outcome: Localized;
  metric: string;
};

export type TimelineMilestone = {
  label: Localized;
  detail: Localized;
  quarter: string;
};

export type PricingPlan = {
  name: Localized;
  ribbon: Localized;
  price: string;
  description: Localized;
  perks: Localized[];
  featured?: boolean;
};

export type Testimonial = {
  quote: Localized;
  person: string;
  role: Localized;
};
