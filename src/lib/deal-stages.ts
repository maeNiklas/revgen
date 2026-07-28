import type { BadgeProps } from "@/components/ui/badge";

export const DEAL_STAGE_META: Record<
  string,
  { label: string; badge: NonNullable<BadgeProps["variant"]> }
> = {
  LEAD: { label: "Lead", badge: "default" },
  QUALIFIED: { label: "Kvalificerad", badge: "blue" },
  PROPOSAL: { label: "Offert", badge: "purple" },
  NEGOTIATION: { label: "Förhandling", badge: "amber" },
  WON: { label: "Vunnen", badge: "green" },
  LOST: { label: "Förlorad", badge: "red" },
};

export const DEAL_STAGE_ORDER = [
  "LEAD",
  "QUALIFIED",
  "PROPOSAL",
  "NEGOTIATION",
  "WON",
  "LOST",
] as const;
