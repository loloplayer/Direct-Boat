import { useState } from "react";
import { MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import ResponsiveImage from "@/components/ResponsiveImage";
import { useLanguage } from "@/contexts/LanguageContext";
import { bookingPolicies } from "@/data/bookingPolicies";
import { charterPackages, dolphinTripMessage, packageBoats, packageFromPrice, packageOption, type CharterPackage } from "@/data/packages";
import { money } from "@/data/siteData";
import { boatBookingMessage, formatBookingDate, startTimes } from "@/lib/boatBooking";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const t = {
  en: { kicker: "Packages", title: "Packages & experiences", text: "Same prices as the boats, with the extras included at no extra cost.", boat: "Boat", time: "Start time", perPerson: "per person", check: "Check availability", book: "Book on WhatsApp", from: "from" },
  es: { kicker: "Paquetes", title: "Paquetes y experiencias", text: "Los mismos precios que los barcos, con los extras incluidos sin coste adicional.", boat: "Barco", time: "Hora de salida", perPerson: "por persona", check: "Consultar disponibilidad", book: "Reservar por WhatsApp", from: "desde" },
  fr: { kicker: "Formules", title: "Formules & expériences", text: "Les mêmes prix que les bateaux, avec les extras inclus sans supplément.", boat: "Bateau", time: "Heure de départ", perPerson: "par personne", check: "Vérifier la disponibilité", book: "Réserver sur WhatsApp", from: "dès" },
  de: { kicker: "Pakete", title: "Pakete & Erlebnisse", text: "Dieselben Preise wie die Boote, die Extras sind ohne Aufpreis inklusive.", boat: "Boot", time: "Abfahrtszeit", perPerson: "pro Person", check: "Verfügbarkeit prüfen", book: "Über WhatsApp buchen", from: "ab" },
} as const;

const field = "mt-1 h-10 w-full rounded-sm border border-input bg-background px-3 text-sm";

function PackageCard({ pkg }: { pkg: CharterPackage }) {
  const { lang, copy } = useLanguage(); const s = t[lang];
  const options = packageBoats(pkg);
  const [slug, setSlug] = useState(options[0].slug);
  const boat = options.find(b => b.slug === slug) ?? options[0];
  const max = pkg.shared ? pkg.shared.maxPeople : boat.maxGuests;
  const [date, setDate] = useState(""); const [time, setTime] = useState(""); const [guests, setGuests] = useState(2);
  const people = Math.min(guests, max);
  const price = pkg.shared ? packageFromPrice(pkg) : packageOption(pkg, boat.slug).price;
  const href = pkg.shared
    ? getWhatsAppUrl(lang, dolphinTripMessage(lang, people, formatBookingDate(date, lang)))
    : getWhatsAppUrl(lang, `${pkg.name[lang]} · ${boatBookingMessage(lang, boat, packageOption(pkg, boat.slug), people, date, time)}`);
  return <article className="flex flex-col overflow-hidden rounded-md border border-border bg-card">
    <ResponsiveImage image={pkg.image} alt={pkg.alt[lang]} sizes="(min-width:1024px) 25vw, (min-width:768px) 50vw, 100vw" className="aspect-[4/3] w-full object-cover" />
    <div className="flex flex-1 flex-col p-6">
      <h3 className="font-display text-3xl">{pkg.name[lang]}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{pkg.summary[lang]}</p>
      <p className="mt-3 text-sm"><strong>{options.length > 1 && !pkg.shared ? `${s.from} ${money(packageFromPrice(pkg), lang)}` : money(price, lang)}</strong>{pkg.shared ? ` ${s.perPerson}` : ""} · {copy.vatIncluded}</p>
      <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="size-3.5" strokeWidth={1.5} />{boat.location.name[lang]}</p>
      <p className="mt-3 text-sm leading-6">{pkg.includes[lang]}</p>
      {!pkg.shared && <p className="mt-3 text-xs leading-5 text-muted-foreground">{bookingPolicies[lang].payment} {bookingPolicies[lang].weather}</p>}
      <div className="mt-5 grid gap-3">
        {options.length > 1 && <label className="text-xs font-medium">{s.boat}<select value={slug} onChange={e => setSlug(e.target.value)} className={field}>{options.map(b => <option key={b.slug} value={b.slug}>{b.name} · {money(packageOption(pkg, b.slug).price, lang)}</option>)}</select></label>}
        <label className="text-xs font-medium">{copy.fields.date}<input type="date" value={date} onChange={e => setDate(e.target.value)} className={field} /></label>
        {!pkg.shared && <label className="text-xs font-medium">{s.time}<select value={time} onChange={e => setTime(e.target.value)} className={field}><option value="">—</option>{startTimes.map(v => <option key={v} value={v}>{v}</option>)}</select></label>}
        <label className="text-xs font-medium">{copy.fields.guests}<select value={people} onChange={e => setGuests(Number(e.target.value))} className={field}>{Array.from({ length: max }, (_, i) => i + 1).map(n => <option key={n} value={n}>{n}</option>)}</select></label>
      </div>
      <Button asChild className="mt-6 w-full"><a href={href} target="_blank" rel="noreferrer"><MessageCircle />{pkg.shared ? s.check : s.book}</a></Button>
    </div>
  </article>;
}

export default function PackagesSection() {
  const { lang } = useLanguage(); const s = t[lang];
  return <section className="py-16 md:py-36"><div className="mx-auto max-w-7xl px-6 md:px-10">
    <div className="max-w-3xl"><p className="section-kicker">{s.kicker}</p><h2 className="section-title">{s.title}</h2><p className="section-copy">{s.text}</p></div>
    <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{charterPackages.map(pkg => <PackageCard key={pkg.id} pkg={pkg} />)}</div>
  </div></section>;
}
