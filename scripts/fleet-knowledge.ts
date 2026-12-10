import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { boats, waterActivities, jetSkiAddon } from "../src/data/siteData";

import { charterPackages, packageBoats, packageOption } from "../src/data/packages";
import { bookingPolicies } from "../src/data/bookingPolicies";

export const fleetKnowledge = [
  "Authoritative fleet and pricing:",
  bookingPolicies.en.payment,
  bookingPolicies.en.weather,
  `Jet Ski add-on only: EUR ${jetSkiAddon.price} per Jet Ski for ${jetSkiAddon.durationHours} hour, VAT included, booked together with any private boat charter through Banús Charters WhatsApp. Guests can request 1 or 2 Jet Skis. Location: ${jetSkiAddon.location.name.en}. No standalone Jet Ski activity or standalone rates are offered.`,
  "Private charter booking: Banús Charters WhatsApp +34 600 63 71 18 (https://wa.me/34600637118).",
  ...boats.map(boat => `${boat.name}: ${boat.type.en}, ${boat.length ?? "length not specified"}, max ${boat.maxGuests} guests${boat.slug === "catamaran-bali-4" ? " plus 2 crew" : ""}. Departure: ${boat.location.name.en}, ${boat.location.address.en}. Private prices: ${boat.prices.map(p => `${p.label.en} EUR ${p.price}`).join("; ")}. Includes ${boat.includes.map(i => i.en).join(", ")}.`),
  ...waterActivities.map(activity => `${activity.title.en}: ${activity.description.en} Location: ${activity.location.name.en}, ${activity.location.address.en}. Prices: ${activity.prices.map(p => `${p.label.en} EUR ${p.price}`).join("; ")}. Booking: ${activity.booking === "company" ? "Banús Charters WhatsApp +34 600 63 71 18" : "directly with The Point WhatsApp +34 622 26 49 91, mentioning Banús Charters"}.`),
  "Packages (booked via Banús Charters WhatsApp, extras at no extra cost):",
  ...charterPackages.map(pkg => pkg.shared ? `${pkg.name.en}: ${pkg.summary.en}, EUR ${pkg.shared.pricePerPerson} per person, VAT included, departing ${packageBoats(pkg)[0].location.name.en}. ${pkg.includes.en} The only shared/per-seat format offered; no fixed time picker, guests send preferred date and number of people.` : `${pkg.name.en}: ${pkg.summary.en}. Price: ${packageBoats(pkg).map(b => `${b.name} EUR ${packageOption(pkg, b.slug).price}`).join(" or ")}, VAT included, same as the boat price. ${pkg.includes.en} Departure ${packageBoats(pkg)[0].location.name.en}. 30% deposit, rest on board; weather cancellation by the captain = full deposit refund or free reschedule.`),
  "Suggest Sea Ray 260 for small budgets and groups up to 8, Sea Ray Sundancer 540 for groups up to 12. All prices include VAT. Never guarantee availability.",
].join("\n");

export async function writeFleetKnowledge(root: string) {
  await writeFile(resolve(root, "supabase/functions/charter-chat/fleet.generated.ts"), `// Generated from central siteData and fleet prices; do not edit.\nexport const fleetKnowledge = ${JSON.stringify(fleetKnowledge)};\n`);
}