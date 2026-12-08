import { Waves } from "lucide-react";
import { jetSkiAddon, money } from "@/data/siteData";
import { useLanguage } from "@/contexts/LanguageContext";
import ResponsiveImage from "@/components/ResponsiveImage";

export default function JetSkiAddon({ quantity, onQuantityChange }: { quantity: number; onQuantityChange: (quantity: number) => void }) {
  const { lang, copy } = useLanguage();
  return <article className="mt-12 overflow-hidden rounded-md border border-border bg-card">
    {jetSkiAddon.image ? <ResponsiveImage image={jetSkiAddon.image} alt={jetSkiAddon.title[lang]} className="aspect-[4/3] w-full object-cover" /> : <div className="flex h-24 items-center justify-center bg-muted" aria-hidden="true"><Waves className="size-8 text-sea" strokeWidth={1.5} /></div>}
    <div className="p-6">
      <p className="section-kicker">{jetSkiAddon.kicker[lang]}</p>
      <h2 className="mt-2 font-display text-3xl">{jetSkiAddon.title[lang]}</h2>
      <p className="mt-3 text-sm"><strong>{money(jetSkiAddon.price, lang)}</strong> · {jetSkiAddon.unit[lang]} · {copy.vatIncluded}</p>
      <p className="mt-2 text-sm text-muted-foreground">{jetSkiAddon.description[lang]} · {jetSkiAddon.location.name[lang]}</p>
      <label className="mt-5 block text-xs font-medium">{jetSkiAddon.quantity[lang]}
        <select value={quantity} onChange={event => onQuantityChange(Number(event.target.value))} className="mt-1 h-10 w-full rounded-sm border border-input bg-background px-3 text-sm">
          {jetSkiAddon.quantities.map(value => <option key={value} value={value}>{value === 0 ? jetSkiAddon.none[lang] : String(value)}</option>)}
        </select>
      </label>
    </div>
  </article>;
}