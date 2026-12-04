import type { IconName } from "./content";
import type { ServiceDetail } from "./service-details";

export type { IconName } from "./content";
export type { Post, Block } from "./blog";
export type { Country, VisaDocGroup, VisaDocuments } from "./destinations";
export type { ServiceDetail } from "./service-details";

/** A service as the site renders it: the switcher card plus its detail page. */
export type ServiceItem = {
  id: string; // also the URL slug
  icon: IconName;
  title: string;
  summary: string;
  points: string[];
  pointIcons: IconName[];
  featured?: boolean;
  visual: { label: string; title: string; status: string; chip: string };
  detail: ServiceDetail;
};

export type Stat = { value: string; label: string; demo?: boolean };
export type FaqItem = { q: string; a: string; demo?: boolean };

/** Site-wide facts edited in Admin > Settings. Empty strings mean "not set yet". */
export type SiteSettings = {
  phone: string;
  whatsapp: string;
  email: string;
  streetAddress: string;
  city: string;
  region: string;
  postalCode: string;
  /** Country as visitors read it, e.g. "Bangladesh". */
  country: string;
  /** Two-letter ISO code for search engines, e.g. "BD". */
  countryCode: string;
  /** Office coordinates for search engines; empty when unknown. */
  latitude: string;
  longitude: string;
  openingHoursLabel: string;
  /** Machine-readable hours for search engines, e.g. "Sa-Th 10:00-19:00". */
  openingHours: string;
  nextIntake: string;
  sameAs: string[];
  notifyEmails: string[]; // who receives new-lead emails
};

/** The icons an editor can pick in the admin. */
export const ICON_CHOICES: IconName[] = [
  "cap", "passport", "bank", "file", "card", "target", "users", "wallet", "shield", "globe", "clock", "check",
  "phone", "mail", "pin", "plane", "chat", "spark", "userCheck", "fileSearch", "layers", "bolt", "calendar", "receipt", "message", "pen",
];
