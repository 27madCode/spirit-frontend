import type { LucideIcon } from "lucide-react";

export type ServiceSlug =
  | "web-apps"
  | "tech-support"
  | "digital-subscriptions"
  | "paid-ads"
  | "playstation"
  | "dynamic-qr";

export type EngineerId = "eng-1" | "eng-2" | "eng-3";

export interface ContactInfo {
  whatsapp: string;
  whatsappDisplay: string;
  email: string;
}

export interface Engineer {
  id: EngineerId;
  name: string;
  specialty: string;
  services: ServiceSlug[];
  photo: string;
}

export interface Service {
  slug: ServiceSlug;
  title: string;
  short: string;
  icon: LucideIcon;
  engineer: EngineerId;
  offers: string[];
}

export interface WorkItem {
  id: string;
  name: string;
  service: ServiceSlug;
  image: string;
}

export interface ProcessStep {
  n: string;
  title: string;
  desc: string;
}

export interface NavItem {
  label: string;
  to: string;
}