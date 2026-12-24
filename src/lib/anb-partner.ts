/**
 * Configurable partner referral URL builder for ANB Group Travel.
 *
 * Workflow (matches Booking.com / Expedia partner onboarding):
 * 1. Register this site in ANB Admin -> Affiliates & Partners to obtain a Partner ID.
 * 2. Set `NEXT_PUBLIC_ANB_PARTNER_CODE=<assigned_id>` in environment configuration.
 *
 * When `NEXT_PUBLIC_ANB_PARTNER_CODE` is unset, links still resolve cleanly to
 * ANB Group Travel without emitting empty or broken query parameters.
 */

const PARTNER_CODE_PATTERN = /^[a-z0-9][a-z0-9_-]{1,62}$/;

const rawPartnerCode = (process.env.NEXT_PUBLIC_ANB_PARTNER_CODE || "").trim().toLowerCase();

export const ANB_PARTNER_CODE = PARTNER_CODE_PATTERN.test(rawPartnerCode)
  ? rawPartnerCode
  : "";

export const ANB_BOOKING_BASE_URL =
  process.env.NEXT_PUBLIC_ANB_BOOKING_URL || "https://anbgrouptravel.com";

export function buildAnbPartnerUrl(
  subId: string,
  options?: {
    from?: string;
    to?: string;
    departureDate?: string;
    campaign?: string;
  },
): string {
  const base = ANB_BOOKING_BASE_URL.replace(/\/+$/, "");
  const params = new URLSearchParams();
  const isRouteDeepLink = Boolean(options?.from || options?.to || options?.departureDate);

  if (options?.from) params.set("from", options.from.trim().toUpperCase());
  if (options?.to) params.set("to", options.to.trim().toUpperCase());
  if (options?.departureDate) params.set("departureDate", options.departureDate.trim());

  if (ANB_PARTNER_CODE) {
    params.set("ref", ANB_PARTNER_CODE);
    if (subId) params.set("sub_id", subId);
    params.set("utm_source", "rvit.co.in");
    params.set("utm_medium", "partner");
    params.set("utm_campaign", options?.campaign || subId);
  }

  const query = params.toString();
  const path = isRouteDeepLink ? "/search" : "/";
  return query ? `${base}${path}?${query}` : `${base}${path}`;
}

export const FEATURED_FLIGHT_ROUTES = [
  { from: "ALA", to: "DXB", label: "Almaty → Dubai", subId: "route_ala_dxb" },
  { from: "ALA", to: "IST", label: "Almaty → Istanbul", subId: "route_ala_ist" },
  { from: "ALA", to: "LHR", label: "Almaty → London", subId: "route_ala_lhr" },
  { from: "ALA", to: "FRA", label: "Almaty → Frankfurt", subId: "route_ala_fra" },
] as const;
