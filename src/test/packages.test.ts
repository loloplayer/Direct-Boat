import { describe, expect, it } from "vitest";
import { charterPackages, packageFromPrice, packageOption } from "@/data/packages";
const pkg = (id: string) => charterPackages.find(p => p.id === id)!;
describe("packages", () => {
  it("Sunset & Cava is €1,000", () => expect(packageFromPrice(pkg("sunset-cava"))).toBe(1000));
  it("Birthday at Sea is from €850", () => { expect(packageFromPrice(pkg("birthday"))).toBe(850); expect(packageOption(pkg("birthday"), "catamaran-bali-4").price).toBe(1000); });
  it("Family Day is €1,150", () => expect(packageFromPrice(pkg("family-day"))).toBe(1150));
  it("Dolphin Trip is €80 per person, max 10", () => expect(pkg("dolphin-trip").shared).toEqual({ pricePerPerson: 80, maxPeople: 10 }));
});
