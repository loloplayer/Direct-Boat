import { boats, image, type Lang, type Localized, type SiteImage } from "./siteData";
import { dolphinTripMaxPeople, dolphinTripPricePerPerson, fleetPrices } from "./fleet";

export interface CharterPackage {
  id: "sunset-cava" | "birthday" | "family-day" | "dolphin-trip";
  name: Localized;
  summary: Localized;
  includes: Localized;
  image: SiteImage;
  alt: Localized;
  hours: number;
  /** Private packages: boats it can run on (price = that boat's price for `hours`). */
  boatSlugs: string[];
  shared?: { pricePerPerson: number; maxPeople: number };
}

export const charterPackages: CharterPackage[] = [
  { id: "sunset-cava", hours: 3, boatSlugs: ["catamaran-bali-4"], image: image("pkg-sunset-cava", 1600, 1200),
    name: { en: "Sunset & Cava", es: "Atardecer y Cava", fr: "Coucher de soleil & Cava", de: "Sonnenuntergang & Cava" },
    summary: { en: "Catamaran Bali 4.0 · 3 h at sunset", es: "Catamarán Bali 4.0 · 3 h al atardecer", fr: "Catamaran Bali 4.0 · 3 h au coucher du soleil", de: "Katamaran Bali 4.0 · 3 Std. zum Sonnenuntergang" },
    includes: { en: "A bottle of cava included at no extra cost.", es: "Una botella de cava incluida sin coste extra.", fr: "Une bouteille de cava incluse sans supplément.", de: "Eine Flasche Cava ohne Aufpreis inklusive." },
    alt: { en: "Couple relaxing on a boat deck at sunset", es: "Pareja relajándose en la cubierta de un barco al atardecer", fr: "Couple se détendant sur le pont d'un bateau au coucher du soleil", de: "Paar entspannt bei Sonnenuntergang an Deck eines Bootes" } },
  { id: "birthday", hours: 3, boatSlugs: ["catamaran-bali-4", "azimut-39-fly"], image: image("pkg-birthday", 1600, 1200),
    name: { en: "Birthday at Sea", es: "Cumpleaños en el mar", fr: "Anniversaire en mer", de: "Geburtstag auf See" },
    summary: { en: "Bali 4.0 or Azimut 39 Fly · 3 h", es: "Bali 4.0 o Azimut 39 Fly · 3 h", fr: "Bali 4.0 ou Azimut 39 Fly · 3 h", de: "Bali 4.0 oder Azimut 39 Fly · 3 Std." },
    includes: { en: "Cava and simple birthday decoration on board, at no extra cost.", es: "Cava y decoración sencilla de cumpleaños a bordo, sin coste extra.", fr: "Cava et décoration d'anniversaire simple à bord, sans supplément.", de: "Cava und schlichte Geburtstagsdekoration an Bord, ohne Aufpreis." },
    alt: { en: "Friends celebrating with drinks on a boat", es: "Amigos celebrando con copas en un barco", fr: "Amis célébrant avec des verres sur un bateau", de: "Freunde feiern mit Getränken auf einem Boot" } },
  { id: "family-day", hours: 4, boatSlugs: ["catamaran-bali-4"], image: image("pkg-family-day", 1600, 1200),
    name: { en: "Family Day", es: "Día en familia", fr: "Journée en famille", de: "Familientag" },
    summary: { en: "Catamaran Bali 4.0 · 4 h", es: "Catamarán Bali 4.0 · 4 h", fr: "Catamaran Bali 4.0 · 4 h", de: "Katamaran Bali 4.0 · 4 Std." },
    includes: { en: "Swim stop, relaxed route and cava for the adults, at no extra cost.", es: "Parada para baño, ruta tranquila y cava para los adultos, sin coste extra.", fr: "Arrêt baignade, itinéraire tranquille et cava pour les adultes, sans supplément.", de: "Badestopp, entspannte Route und Cava für die Erwachsenen, ohne Aufpreis." },
    alt: { en: "Family with children on the deck of a boat", es: "Familia con niños en la cubierta de un barco", fr: "Famille avec enfants sur le pont d'un bateau", de: "Familie mit Kindern an Deck eines Bootes" } },
  { id: "dolphin-trip", hours: 2, boatSlugs: ["catamaran-bali-4"], image: image("pkg-dolphin-trip", 1600, 1200),
    shared: { pricePerPerson: dolphinTripPricePerPerson, maxPeople: dolphinTripMaxPeople },
    name: { en: "Dolphin Trip (shared)", es: "Excursión de delfines (compartida)", fr: "Sortie dauphins (partagée)", de: "Delfintour (geteilt)" },
    summary: { en: "Catamaran · 2 h · small groups, max 10 people per departure", es: "Catamarán · 2 h · grupos reducidos, máx. 10 personas por salida", fr: "Catamaran · 2 h · petits groupes, 10 personnes max. par départ", de: "Katamaran · 2 Std. · kleine Gruppen, max. 10 Personen pro Abfahrt" },
    includes: { en: "Book 1 or more seats. We'll fit you into the next departure. Dolphins are wild, sightings not guaranteed.", es: "Reserva 1 o más plazas. Te incluimos en la próxima salida. Los delfines son salvajes, avistamiento no garantizado.", fr: "Réservez 1 place ou plus. Nous vous plaçons sur le prochain départ. Les dauphins sont sauvages, observation non garantie.", de: "Buchen Sie 1 oder mehr Plätze. Wir planen Sie für die nächste Abfahrt ein. Delfine sind Wildtiere, Sichtungen nicht garantiert." },
    alt: { en: "Dolphins jumping in the sea", es: "Delfines saltando en el mar", fr: "Dauphins sautant dans la mer", de: "Delfine springen im Meer" } },
];

export const packageOption = (pkg: CharterPackage, slug: string) => {
  const option = fleetPrices[slug]?.find(p => Number.parseInt(p.label.en, 10) === pkg.hours);
  if (!option) throw new Error(`Missing ${pkg.hours} h price for ${slug}`);
  return option;
};
export const packageBoats = (pkg: CharterPackage) => pkg.boatSlugs.map(slug => boats.find(b => b.slug === slug)!).filter(Boolean);
export const packageFromPrice = (pkg: CharterPackage) => pkg.shared ? pkg.shared.pricePerPerson : Math.min(...pkg.boatSlugs.map(s => packageOption(pkg, s).price));

export const dolphinTripMessage = (lang: Lang, people: number, dateLabel: string) => {
  const pkg = charterPackages.find(p => p.id === "dolphin-trip")!;
  return {
    en: `Hi, I would like to book the ${pkg.name.en}. Preferred date: ${dateLabel} · People: ${people}. Please fit us into the next departure.`,
    es: `Hola, quiero reservar la ${pkg.name.es}. Fecha preferida: ${dateLabel} · Personas: ${people}. Por favor, incluidnos en la próxima salida.`,
    fr: `Bonjour, je souhaite réserver la ${pkg.name.fr}. Date souhaitée : ${dateLabel} · Personnes : ${people}. Merci de nous placer sur le prochain départ.`,
    de: `Guten Tag, ich möchte die ${pkg.name.de} buchen. Wunschdatum: ${dateLabel} · Personen: ${people}. Bitte planen Sie uns für die nächste Abfahrt ein.`,
  }[lang];
};

export const packagesFaq: Record<Lang, [string, string]> = {
  en: ["Do you offer packages?", "Yes. Sunset & Cava (Bali 4.0, 3 h, €1,000), Birthday at Sea (Bali 4.0 or Azimut 39 Fly, 3 h, from €850), Family Day (Bali 4.0, 4 h, €1,150) with extras at no extra cost, and the shared Dolphin Trip (catamaran, 2 h, €80 per person, max 10 people). VAT included."],
  es: ["¿Tenéis paquetes?", "Sí. Atardecer y Cava (Bali 4.0, 3 h, 1.000 €), Cumpleaños en el mar (Bali 4.0 o Azimut 39 Fly, 3 h, desde 850 €), Día en familia (Bali 4.0, 4 h, 1.150 €) con extras sin coste, y la Excursión de delfines compartida (catamarán, 2 h, 80 € por persona, máx. 10 personas). IVA incluido."],
  fr: ["Proposez-vous des formules ?", "Oui. Coucher de soleil & Cava (Bali 4.0, 3 h, 1 000 €), Anniversaire en mer (Bali 4.0 ou Azimut 39 Fly, 3 h, dès 850 €), Journée en famille (Bali 4.0, 4 h, 1 150 €) avec extras sans supplément, et la Sortie dauphins partagée (catamaran, 2 h, 80 € par personne, 10 personnes max.). TVA incluse."],
  de: ["Bieten Sie Pakete an?", "Ja. Sonnenuntergang & Cava (Bali 4.0, 3 Std., 1.000 €), Geburtstag auf See (Bali 4.0 oder Azimut 39 Fly, 3 Std., ab 850 €), Familientag (Bali 4.0, 4 Std., 1.150 €) mit Extras ohne Aufpreis sowie die geteilte Delfintour (Katamaran, 2 Std., 80 € pro Person, max. 10 Personen). Inkl. MwSt."],
};
