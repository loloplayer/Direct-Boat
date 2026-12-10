Project code rule: Keep vessel specifications, imagery and booking context in src/data/siteData.ts, with every editable price centralized in src/data/fleet.ts, to prevent cross-page drift.
Project architecture rule: Public routes are language-prefixed (/en, /es, /fr, /de); the route language is the source of truth for navigation and copy.
Project security rule: Public lead forms may insert validated rows but never select lead data; AI credentials and prompts stay in an Edge Function.
- Location rule: Every vessel and water activity carries a centralized exact service location used consistently by UI, booking messages, structured data, and AI recommendations.
Project design-system rule: Use only the semantic Banús Charters tokens and the 2px/4px/12px radius scale, with one shared shadow, so every surface stays on-brand.
Project fleet-capacity rule: Store both localized capacity display copy and a numeric maxGuests value per vessel, so filters never parse translated labels.

Project SEO rule: A shared route registry drives localized alternatives, sitemap and bounded production prerendering so crawlable HTML and browser navigation cannot drift.
Project content rule: Localized intent guides use centralized vessel data and price tables rather than copied rates, so editorial pages remain accurate when fleet prices change.
Project build rule: Production builds must fail if any registered route cannot prerender its canonical and main H1; transient build-only rendering is not an application backend.
Project catalog knowledge rule: Generate private fleet and activity assistant knowledge from the central catalog during production builds and before function deployment, so booking channels, inclusions and rates cannot drift.
Project booking policy rule: Keep localized payment and captain-cancellation wording in shared booking policy data so FAQ, terms, guides and assistant agree.
Project add-on rule: Keep optional charter extras in the central catalog and pass their selected quantities to the existing boat booking message; never register an add-on as a standalone activity.
Project activity booking rule: Remaining water activity cards use The Point referral tracking, so partner inquiries keep the correct booking channel.
- Packages live in src/data/packages.ts and derive private prices from fleetPrices by duration; only the Dolphin Trip per-person price is stored separately in fleet.ts — keeps package prices identical to boat prices.
