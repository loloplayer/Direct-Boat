import { describe, expect, it } from "vitest";
import { charterDepositPercent, captainCancellationOptions } from "../data/bookingPolicies";
import { jetSkiAddon, boats } from "../data/siteData";
import { boatBookingMessage, boatBookingUrl } from "../lib/boatBooking";
import { publicRoutes } from "../data/routes";

describe("Charter payment and optional Jet Ski rules", () => {
  it("requires a 30 percent charter deposit", () => {
    expect(charterDepositPercent).toBe(30);
  });
  it("offers the client a full deposit refund or free rescheduling after captain cancellation", () => {
    expect(captainCancellationOptions).toEqual(["full-deposit-refund", "free-rescheduling"]);
  });
  it("prices the add-on at 200 euros per Jet Ski for one hour", () => {
    expect(jetSkiAddon.price).toBe(200);
    expect(jetSkiAddon.durationHours).toBe(1);
    expect(jetSkiAddon.quantities).toEqual([0, 1, 2]);
    expect(publicRoutes.some(route => /jet.?ski/i.test(route))).toBe(false);
  });
  it.each(["en", "es", "fr", "de"] as const)("preserves boat booking details and appends only selected extras in %s", lang => {
    for (const boat of boats) {
      const original = boatBookingMessage(lang, boat, boat.prices[0], 2, "2027-06-20", "11:00");
      for (const count of [1, 2]) {
        const message = boatBookingMessage(lang, boat, boat.prices[0], 2, "2027-06-20", "11:00", count);
        expect(message).toBe(`${original} · + jet ski: ${count}`);
        expect(new URL(boatBookingUrl(lang, boat, boat.prices[0], 2, "2027-06-20", "11:00", count)).searchParams.get("text")).toBe(message);
      }
      expect(boatBookingMessage(lang, boat, boat.prices[0], 2, "2027-06-20", "11:00", 0)).toBe(original);
      expect(boatBookingMessage(lang, boat, boat.prices[0], 2, "2027-06-20", "11:00", 3)).toBe(original);
    }
  });
});