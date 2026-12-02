# Competitive landscape: humidity / damp & mould monitoring in rental housing (France first, then UK and Europe)

Research done on 2026-12-02. Method note: WebFetch could not reach vendor sites from this sandbox (augustapp.com and mouldwatch.co.uk failed DNS under the session's network allowlist). So most findings below come from search-engine snippets of the cited pages, not full-page reads. Treat numbers as "as indexed" and re-check them on the source before quoting externally. **[VENDOR CLAIM]** marks figures that come only from vendor marketing or sponsored content.

---

## 1. Competitor profiles (what they sell, target, pricing, geography, funding, traction)

### Takeaway
The market is split three ways:
- **UK:** vertically integrated hardware + SaaS vendors built for social landlords (Switchee, Aico HomeLINK, Vericon, MouldWatch and others). Awaab's Law drives demand.
- **France:** generic IoT / LoRaWAN players (Synox, Qowisio/OCEA, Nexelec, Homeys) that sell infrastructure and sensors to bailleurs sociaux, mostly framed as energy or air quality rather than damp diagnosis.
- **Small landlords / short-term rentals:** consumer-grade device companies (Minut, Layla, Airthings, Netatmo).

None of the vendors found is purely hardware-agnostic and damp-specific.

### Cited Findings

**UK: Awaab's Law vendors (social housing)**

- **Switchee** (UK; hardware + SaaS; the smart thermostat replaces the existing one)
  - Raised £5M in July 2024, led by Octopus Ventures with AXA IM Alts, to "install its devices in one million UK social homes" — [Tech.eu](https://tech.eu/2024/07/10/switchee-granted-ps5m-to-tackle-mould-in-british-social-housing/); [UKTN](https://www.uktech.news/climate-tech/switchee-funding-social-housing-20240710); [Inside Housing](https://insidehousing.co.uk/news/social-housing-proptech-firm-raises-5m-from-two-major-investors-87579)
  - ZoomInfo lists about $9.6M raised in total, with the latest round at $6.4M. This is probably the same £5M round converted to dollars — [ZoomInfo](https://www.zoominfo.com/financial/switchee-ltd/414604738)
  - Earlier rounds: £480k seed and £1.3M — [Housing Technology](https://www.housing-technology.com/switchee-raises-480000-seed-funding); [TechCrunch](https://techcrunch.com/?p=1650415)
  - Traction: about 130 housing associations and about 35,000 homes **[VENDOR CLAIM, roughly 2 years old]** — [Big Issue](https://www.bigissue.com/news/housing/awaabs-law-damp-mould-social-housing-ai/); [Dealroom](https://dealroom.co/companies/switchee/)
  - Leadership: Dealroom reports Leann Hearne became Interim CEO in March 2026 (Tom Robins was CEO from 2021). This could signal a transition; not independently verified — [Dealroom](https://dealroom.co/companies/switchee/)
  - Pricing: "devices from £99 per home" plus a platform subscription quoted on request (third-party comparison, as indexed) — [August app blog](https://www.augustapp.com/blog/best-damp-and-mould-sensors-for-landlords)
  - No evidence found of France or EU activity.

- **Aico HomeLINK** (UK; part of the Ei Electronics group, which is Irish; hardware + portal)
  - Product: environmental sensors (temperature, RH, CO2) that connect to the Ei1000G gateway, which feeds the cloud HomeLINK Portal. Sold alongside Aico's smoke and CO alarm estate, which gives it a strong distribution moat in UK social housing — [Aico](https://www.aico.co.uk/news/creating-healthy-homes-aico-launch-new-environmental-sensors/); [Aico blog](https://aico.co.uk/blog/what-are-environmental-sensors)
  - Traction: "over 22,000 socially rented homes" use HomeLINK **[VENDOR CLAIM, undated]** — [Aico blog](https://aico.co.uk/blog/how-can-connected-devices-help-the-social-housing-industry)
  - Pilots:
    - Selwood Housing (7,000+ homes; started with 100 properties, later 250+) — [Aico case study PDF](https://www.aico.co.uk/wp-content/uploads/2024/01/Selwood-Housing-Case-Study-2.pdf); [techUK](https://www.techuk.org/resource/aico-with-selwood-housing.html)
    - Housing Solutions, 100-home trial — [Aico](https://aico.co.uk/news/housing-solutions-and-aico-announce-iot-trial-partnership-across-100-homes)
    - Wolverhampton Homes, for SHDF retrofit monitoring — [Aico](https://www.aico.co.uk/news/wolverhampton-homes-deploy-homelink-environmental-sensors-to-monitor-results-of-shdf-programme/)
    - Melville HA, expanded to 50 properties — [Inside Housing sponsored](https://www.insidehousing.co.uk/sponsored/the-lasting-benefits-of-smart-tech)
    - Acis Homes case study (Aug 2026) — [Aico PDF](https://www.aico.co.uk/wp-content/uploads/2026/08/Acis-Homes-Case-Study.pdf)
  - Installers resell it as an Awaab's Law compliance product — [Crystal Electronics](https://www.crystalelectronics.co.uk/awaabs-law-compliance-environmental-sensors/)
  - Pricing: not published (no source found).
  - France: Ei Electronics sells smoke alarms in Europe, but no French HomeLINK offer was found.

- **Vericon Systems – MouldSense** (UK; hardware + SaaS)
  - Positioning: "continuous monitoring, guided actions, audit-ready record" **[VENDOR CLAIM]** — [Vericon](https://vericonsystems.com/smart-compliance-solution-for-damp-mould-management/)
  - Pricing: a vendor case study quotes **£16.40 per property per month** (possibly dated) — [Vericon case study](https://vericonsystems.com/case_studies/damp-mould-cost-analysis/). Another guide says price is on application and aimed at social housing — [August app blog](https://www.augustapp.com/blog/best-damp-and-mould-sensors-for-landlords)

- **MouldWatch** (UK; own room-level sensors + mould-risk algorithm + alerting platform + remediation network in England and Wales)
  - Offers webhook, REST API and CSV export. It appears to use its own sensors; no evidence found that it accepts third-party sensors — [MouldWatch](https://www.mouldwatch.co.uk/); [MouldWatch platform](https://www.mouldwatch.co.uk/platform/)

- **Maple Diagnostics** (UK; three-sensor kit; "damp and mould evidence" for surveyors, HAs, local authorities, and social and private landlords)
  - Explicitly positioned on evidence. This is closest to the "legal evidence report" angle — [Maple Diagnostics](https://maple-diagnostics.com/)

- **Livedata HomeSense** (UK; LoRa temperature/RH/CO2 + case management, "UK-hosted, open-source stack")
  - The presentation's data is labelled illustrative — [HomeSense PDF](https://livedata.link/assets/presentations/homesense-presentation.pdf)

- **GeoSphere** (UK; social housing)
  - Example pricing: sensors at £63 each one-off (500 homes × 2 sensors) and "most estates land under £100 a home a year, all-in over the five-year term" **[VENDOR CLAIM]** — [GeoSphere](https://thegeosphere.com/sectors/social-housing)

- **Other UK names**
  - Wondrwall, North Smart Sensors and FireAngel appear in lists of "commonly used" damp and mould platforms — [Gem Agility](https://gemagility.uk/best-damp-and-mould-detection-devices-for-landlords/)
  - FireAngel: Zigbee sensors with an open API — [FireAngel](https://www.fireangel.co.uk/trade/knowledge-hub/whats-the-best-damp-and-mould-solution/)
  - ZapIQ: own sensors over 5G SIM + portal — [ZapIQ](https://zapiq.co.uk/)
  - Aerix: 5G sensors — [Aerix](https://www.aerix.uk/blog/smart-mould-prevention-social-housing-5g)
  - Synetica enLink: LoRaWAN damp/mould sensor — [Synetica](https://synetica.net/enlink-zone-view-home/)
  - MClimate: LoRaWAN — [MClimate](https://mclimate.eu/blogs/blog/combatting-damp-and-mold-problems-in-the-uk-using-multiple-smart-devices)
  - Blue Maestro: BLE sensors — [Blue Maestro](https://bluemaestro.com/pages/ble-sensors-for-monitoring-residential-accommodation-housing)
  - Testo: handheld probes, not fixed sensors — [Test4less](https://www.test4less.co.uk/awaabs-law-explained-how-testo-smart-probes-help-landlords-detect-and-prevent-mould-risks/)
- **Public-sector pilots:**
  - London LOTI: 200 temperature/RH sensors across 18 boroughs — [LOTI](https://loti.london/blog/damp-and-mould-iot-in-social-housing/)
  - Sunderland smart city damp sensors — [Sunderland](https://www.sunderlandoursmartcity.com/news-and-insights/case-studies/smart-mould-and-damp-sensors-data-homes/)
  - MuirCroft LoRaWAN — [Cherry White](https://cherry-white.co.uk/muircrofts-lorawan-solution-for-better-homes/)
- A 2024 landscape review of environmental monitoring technologies for housing exists — [Landscape Review PDF](https://static1.squarespace.com/static/63e35f744bcf3d38b9fbc65e/t/667a8e3e20e40a1b1e693015/1719307842089/Landscape+Review+of+Environmental+Monitoring+Technologies+for+Housing+Final.pdf)
- **Not found:** Invisible Systems, Utopi, Kiwi, ResiSure, CLIMAID and "Hestia" did not appear in any result. No profile data is available for them (see Gaps).

**Pan-European: device companies for rentals**

- **Minut** (Sweden; own sensor + SaaS charged as a monthly fee per property)
  - Started in short-term rentals (noise, occupancy, motion, temperature) and now markets mould-risk analytics. Risk levels are "no / elevated / significant", calculated from temperature and RH; the analysis explicitly "does not confirm mould is present" — [TechCrunch 2022](https://techcrunch.com/2022/03/30/minut-series-b/); [Minut support](https://support.minut.com/en/articles/15251732-mould-risk-analytics)
  - Has French-language blog content on mould prevention for residential rentals, which suggests marketing in France — [Minut FR](https://www.minut.com/fr/blog/mold-prevention-strategy)
  - Funding: $14M Series B in March 2022 led by Almaz Capital ($25M total at that point) — [PhocusWire](https://www.phocuswire.com/rental-monitoring-solution-minut-raises-14m-series-b). Smedvig Capital added $5M in December 2023, bringing Series B to $20M — [Minut](https://www.minut.com/blog/smedvig-capital-join-minut-series-b-round-investing-5m-to-capitalize-on-strong-growth)
  - No 2025–26 round found.
  - Case study: Lodgeur (Texas) saves "up to $1,500 per mould incident" **[VENDOR CLAIM]** — [Minut](https://www.minut.com/case-studies/lodgeur)
  - Pricing: not found in sources.

- **Airthings for Business** (Norway; own sensors + dashboard)
  - $6 per device per month for the full dashboard. A starter kit includes 1 month; the setup requires an active subscription — [Airthings help](https://businesshelp.airthings.com/en/articles/533879-is-airthings-for-business-suitable-for-single-device-use-without-a-subscription)
  - Has a "tenants" landing page — [Airthings](https://www.airthings.com/business/tenants)

- **Netatmo (Legrand)**: no pricing or landlord programme found in searches (see Gaps).

- **Layla** (French-language seller of air-quality sensors for rentals)
  - "Qualité de l'air" sensor (smoke, mould risk, RH; no camera or microphone) at **€99 one-off, no subscription** (previously €189) **[VENDOR CLAIM]** — [Layla](https://layla.eco/fr/blog/meilleur-capteur-qualite-air-location)
  - Its guide for landlords recommends declaring the sensor to the tenant in writing — [Layla](https://layla.eco/fr/blog/surveillance-fumee-moisissure-proprietaires)

**France: IoT / air quality / bailleurs sociaux**

- **Synox** (Montpellier; IoT integrator and platform)
  - Reference: a social landlord deployed about 200 LoRaWAN gateways and about 18,000 sensors over 2 years (snippet; landlord not named in the snippet) — [Synox site map / REX](https://www.synox.io/plan-du-site/)
  - Sells an "Humidité connectée" / indoor air starter kit — [Synox starter kit](https://www.synox.io/solutions-iot/starter-kit-iot/starter-kit-analyse-air-interieur/)
  - Indoor air quality reference with the commune of Sauve — [Synox](https://www.synox.io/nos-realisations-iot/retours-experience-clients/temoignage-commune-sauve/)

- **Qowisio** (Angers; LoRa sensors), now owned by **Groupe OCEA** (metering/energy services for bailleurs)
  - OCEA said Qowisio had 300+ active customers at the time of the acquisition — [OCEA](https://www.groupe-ocea.fr/actualites/expertise/evenements_salons/groupe-ocea-acquisition-societe-qowisio/); [MonImmeuble](https://monimmeuble.com/actualite/efficacite-energetique-le-groupe-ocea-annonce-lacquisition-de-qowisio)

- **Podeliha** (bailleur social, Angers)
  - "35% des problèmes que nous rencontrons proviennent de l'humidité"
  - Equipped 197 homes with connected sensors on VMC (Qowisio); some sensors failed (older article) — [Podeliha](https://podeliha.fr/actualites/objets-connectes-la-finalite-nest-pas-lobjet-mais-son-resultat/); [Smart City Mag](https://www.smartcitymag.fr/article/148/des-technos-pour-les-bailleurs-sociaux)

- **Dynacité** (bailleur): tested temperature/humidity probes for comfort monitoring, cited in the USH 2018 connected housing study — [Union sociale pour l'habitat study PDF](https://www.union-habitat.org/sites/default/files/articles/documents/2018-07/etude_batiments_et_logements_connectes.pdf)

- **Nexelec** (Brittany; LoRaWAN sensor maker)
  - Insafe+ Carbon (CO2/T/RH, NDIR) and Insafe+ Pilot (T/RH); retailer lists them unavailable — [Domadoo](https://www.domadoo.fr/fr/detecteur-monoxyde-de-carbone-connecte/6540-nexelec-capteur-de-dioxyde-de-carbone-insafe-carbon-lorawan-temperature-humidite.html); [Domadoo Pilot](https://www.domadoo.fr/fr/capteurs-qualite-de-l-air/6539-nexelec-capteur-de-temperature-et-d-humidite-insafe-pilot-lorawan.html)
  - Newer VISTA RISE / VISTA WAVE / AERO CO2 range; "15+ year battery life" and COFRAC-validated metrology **[VENDOR CLAIM]** — [Nexelec RISE](https://nexelec.eu/store/rise/); [Nexelec WAVE](https://nexelec.eu/produit/vista-wave/); [Nexelec IAQ](https://nexelec.eu/en/temperature-and-air-quality-measurement/indoor-air-quality/)
  - Sells hardware through integrators (e.g., RG2i) — [RG2i](https://www.rg2i.com/capteurs-lorawan-nexelec/)

- **Homeys** (energy management software)
  - Claims to ingest LoRa and Sigfox probe data and has a "bailleur social" offer. This is the closest French example of a software layer over third-party sensors, but it is energy-focused — [Homeys](https://www.homeys.fr/logiciel/bailleur-social)

- **Feelbat** (La Réunion)
  - Raised €1.5M for the "Delta HM" connected sensor that measures **humidity inside walls** (about 2 years ago) — [Pôle Sociétés](https://polesocietes.com/actualites/levee-de-fonds/feelbat-leve-1-5-million-d-euros-pour-detecter-facilement-l-humidite-dans-les-murs)

- **France Air Connect**
  - CO2/T/RH sensor + web platform; 1-year subscription sold together with the sensor; aimed at buildings in general — [France Air](https://espacepro.france-air.com/france-air-connect)

- **CozyAir** (startup)
  - Sensors used by CSTB/OQAI in the national housing indoor air campaign (571 surveys) — [CSTB](https://www.cstb.fr/nos-offres/nos-references-clients/qai-startup-cozyair-capteur-connecte)

- **ADEME** has published on indoor air micro-sensors and occupant behaviour (relevant to the "tenant behaviour" question) — [ADEME](https://librairie.ademe.fr/air/6621-qualite-de-l-air-interieur-micro-capteurs-et-comportements-des-occupants.html)

### Inferences
- UK price anchors (as indexed):
  - Hardware: about £60–£100 per home (Switchee "from £99", GeoSphere £63 per sensor)
  - SaaS: about £100 per home per year (GeoSphere) up to about £197 per home per year (Vericon £16.40/month)
  - Airthings: $72 per device per year
- In France, a software-only player using €10–€20 Zigbee T/RH sensors could therefore undercut UK integrated offers on hardware cost by an order of magnitude. Its SaaS fee could plausibly sit at €2–€8 per dwelling per month. This range is my inference, not a sourced figure.
- French incumbents (Synox, OCEA/Qowisio, Nexelec) sell infrastructure (LoRaWAN, metering) to large bailleurs and frame it as energy or IAQ. None of the results showed damp-specific diagnostic analytics, tenant-facing advice, or decency evidence packs.
- Minut and Layla are the only players found addressing French private landlords directly with mould risk. Both are device-bound (proprietary hardware).

### Gaps
- No data found on Invisible Systems, Utopi, Kiwi, ResiSure, CLIMAID, Hestia, Ubiant, Hiboo, Elichens, Kaiterra, Awair, Sensative, Adeunis, Watteco, IoT Valley, Hager, Somfy, Hellio, Qivivo, Sowee, Ecotrade or "Saint-Gobain Habitat" in these searches. They need targeted follow-up. From background knowledge (unverified here): Qivivo was a connected thermostat acquired by Engie, and Sowee was EDF's smart-home brand that has since wound down. Do not cite either without checking.
- Netatmo/Legrand pricing and landlord programme: not found.
- Minut per-property pricing: not found in indexed pages.
- Aico/Switchee/Vericon current contract prices: not found in procurement records.

---

## 2. French social landlords: known deployments of humidity / air-quality sensors

### Takeaway
Documented French deployments are few, mostly older, and energy- or VMC-oriented:
- Podeliha: 197 homes, Qowisio
- Dynacité: T/RH probe trial
- an unnamed bailleur with about 18,000 sensors via Synox

No public evidence was found of humidity or damp-mould sensor programmes at Paris Habitat, CDC Habitat, 3F or Vilogia. No 2025–26 BOAMP/OPH tender specifically for dwelling T/RH sensors surfaced.

### Cited Findings
- Podeliha: 35% of its problems come from humidity; 197 homes fitted with sensors (Qowisio, on VMC); sensors were out of service in some cases — [Podeliha](https://podeliha.fr/actualites/objets-connectes-la-finalite-nest-pas-lobjet-mais-son-resultat/); [Smart City Mag](https://www.smartcitymag.fr/article/148/des-technos-pour-les-bailleurs-sociaux)
- Dynacité T/RH probe experiment (2018 USH study) — [USH PDF](https://www.union-habitat.org/sites/default/files/articles/documents/2018-07/etude_batiments_et_logements_connectes.pdf)
- Synox: a bailleur social with about 200 gateways and about 18,000 sensors in 2 years — [Synox](https://www.synox.io/plan-du-site/)
- Searches for Paris Habitat, CDC Habitat and Vilogia humidity-sensor experiments returned nothing relevant (search-based negative result) — search on 2026-12-02; no URL
- Procurement: the only close CPV 38931000 (humidity/temperature monitoring apparatus) tender found was CHU Rennes (deadline 12/03/2026), which is not a bailleur. OPH tenders seen (Somme, Vendée, Oise) were for heat pumps and works, not sensors — [Bretagne Marchés Publics](https://www.bretagne-marchespublics.com/avis/fourniture-installation-mise-en-service-et-accompagnement-au-changement-d-un-systeme-de-surveillance-de-la-temperature-et-autres-mesures-physiques-accreditables-cofrac/tTveupsButQTnH-Ml82W); [Semagora Vendée](https://semagora.com/marches-publics/acheteurs/office-public-de-l-habitat-de-vendee--27850001200184)
- Legal pressure is rising in France:
  - A lawyer's blog cites TJ Rennes (3 August 2026) ordering a bailleur social to bring dwellings into conformity within 3 months, with a penalty of €100 per day per apartment. Unverified in official databases — [Kohen Avocats](https://kohenavocats.fr/2026/09/18/logement-humide-moisissures-locataire-travaux-baisse-loyer-recours-2026/)
  - The decency rules require ventilation that removes humidity effectively; a breach can lead to rent reduction or suspension — [Service-Public](https://www.service-public.gouv.fr/particuliers/vosdroits/F2042?edit=1&lang=en)

### Inferences
- France has no Awaab's-Law equivalent with statutory response times, so bailleurs buy sensors for energy and VMC maintenance rather than for damp compliance. Litigation (rent reductions, astreintes) is the emerging driver, which favours an "evidence + diagnosis" product over pure alerting.
- Existing LoRaWAN estates (Synox, OCEA/Qowisio) could be a channel: a software player could ingest their T/RH data rather than compete on hardware.

### Gaps
- Names of the Synox bailleur and the current status of Podeliha's programme.
- Systematic BOAMP/TED search (CPV 38931000, 32441000; keywords "capteurs", "hygrométrie", "IoT", OPH/ESH) was not possible beyond aggregator snippets.

---

## 3. Pricing models and hardware costs

### Takeaway
Three models dominate:
- device + per-home monthly SaaS (Vericon £16.40/month; Minut monthly per property)
- per-device subscription (Airthings $6/device/month)
- one-off hardware with no subscription (Layla €99)

UK social-housing bundles land around £100–£200 per home per year.

### Cited Findings
- Vericon: £16.40 per property per month — [Vericon](https://vericonsystems.com/case_studies/damp-mould-cost-analysis/)
- GeoSphere: £63 per sensor; under £100 per home per year all-in over 5 years — [GeoSphere](https://thegeosphere.com/sectors/social-housing)
- Switchee: devices from £99 per home + subscription on request — [August app](https://www.augustapp.com/blog/best-damp-and-mould-sensors-for-landlords)
- Airthings: $6 per device per month — [Airthings help](https://businesshelp.airthings.com/en/articles/533879-is-airthings-for-business-suitable-for-single-device-use-without-a-subscription)
- Minut: monthly fee per property (amount not found) — [TechCrunch](https://techcrunch.com/2022/03/30/minut-series-b/)
- Layla: €99 one-off, no subscription — [Layla](https://layla.eco/fr/blog/meilleur-capteur-qualite-air-location)
- Cost of reactive damp remediation: £1,500–£5,000+ per property (guide) — [Gem Agility](https://gemagility.uk/best-damp-and-mould-detection-devices-for-landlords/)
- Minut/Lodgeur: up to $1,500 saved per mould incident **[VENDOR CLAIM]** — [Minut](https://www.minut.com/case-studies/lodgeur)

### Inferences
- Commodity Zigbee T/RH sensors (e.g., Aqara/Sonoff class) retail far below £63. A hardware-agnostic model shifts value to software. This is a cost inference without a retail price source in this research.

### Gaps
- Aico HomeLINK and Nexelec unit prices; French bailleur contract prices.

---

## 4. Software-only / hardware-agnostic platforms

### Takeaway
No damp-specific, sensor-agnostic analytics SaaS was found. The nearest options are:
- generic IoT platforms (Sensor-Online, Datacake, myDevices)
- energy software that ingests third-party LoRa/Sigfox data (Homeys in France)
- vendors with open APIs that still sell their own hardware (MouldWatch, FireAngel, HomeSense)

### Cited Findings
- Sensor-Online: hardware- and network-agnostic (LoRaWAN, Zigbee/Z-Wave, Modbus), 500+ LoRaWAN decoders, open API. No damp logic — [Sensor-Online](https://sensor-online.se/)
- Datacake and myDevices host Nexelec templates (generic IoT dashboards) — [Datacake](https://datacake.co/lorawan-templates/manufacturers/nexelec); [myDevices](https://mydevices.com/product/nexelec-insafe-carbon/)
- MouldWatch: REST/webhook/CSV, but its own sensors — [MouldWatch](https://www.mouldwatch.co.uk/platform/)
- FireAngel: Zigbee sensors with open API — [FireAngel](https://www.fireangel.co.uk/trade/knowledge-hub/whats-the-best-damp-and-mould-solution/)
- Homeys: ingests LoRa/Sigfox probes for bailleurs (energy) — [Homeys](https://www.homeys.fr/logiciel/bailleur-social)
- AI framing in UK trade media ("AI holds the key" to Awaab's Law) — [Big Issue](https://www.bigissue.com/news/housing/awaabs-law-damp-mould-social-housing-ai/); [SocialHousing.ai](https://www.socialhousing.ai/awaabs-law-series-4-of-5-the-ai-tools-social-landlords-should-be-looking-at-2/)

### Inferences
- A Zigbee/Matter + Home Assistant / Zigbee2MQTT ingestion layer with damp-specific analytics appears to be an empty niche commercially, at least in indexed sources. The risk is that support, installation and data reliability with consumer hardware are what integrated vendors are actually paid for.

### Gaps
- No search coverage of Home Assistant community add-ons or open-source mould-risk projects (e.g., VTT/Sedlbauer isopleth models) packaged commercially.

---

## 5. Gaps for small private landlords and agences in France; AI diagnosis; evidence reports; French compliance

### Takeaway
There is visible white space in France on four counts:
- no French-language product targets private bailleurs or agences de gestion with damp **diagnosis** that separates tenant behaviour (drying laundry, no aeration, low heating) from building defects (thermal bridges, failed VMC, infiltration)
- none produces **evidence reports aligned with logement décent** for litigation or état des lieux disputes
- none integrates with French rental management software
- Maple Diagnostics (UK) is the only explicit "evidence" positioning found

### Cited Findings
- Minut's analysis only says conditions are favourable for mould, not cause or presence — [Minut support](https://support.minut.com/en/articles/15251732-mould-risk-analytics)
- Maple Diagnostics sells "damp and mould evidence" to surveyors and landlords (UK) — [Maple Diagnostics](https://maple-diagnostics.com/)
- Vericon claims an "audit-ready record" (UK, social housing) — [Vericon](https://vericonsystems.com/smart-compliance-solution-for-damp-mould-management/)
- A French property manager notes humidity has become a source of disputes and that a sensor gives objective data to act on ventilation or heating — [La Parisienne Immobilière](https://laparisienneimmobiliere.fr/innovations-gestion-locative/)
- BailFacile publishes tenant-side guidance on breaking a lease for humidity (i.e., French rental software is aware of the topic). No sensor feature was found — [BailFacile](https://www.bailfacile.fr/guides/casser-bail-cause-humidite)
- Awaab's Law timeline (vendor-sourced): Phase 2 from 30 November 2026 — [Maple Diagnostics](https://maple-diagnostics.com/). A consultation on extending the law to private rentals reportedly closes 18 December 2026 (unverified against gov.uk) — [August app](https://www.augustapp.com/blog/best-damp-and-mould-sensors-for-landlords)

### Inferences
- The opportunity for a French software-only player:
  - (a) BYO cheap Zigbee/Matter T/RH sensors, or bundled sensors at cost
  - (b) AI attribution of behaviour vs building, using signatures such as RH spikes tied to occupancy and cooking/showering versus persistent cold-surface dew-point risk
  - (c) a PDF "rapport de suivi hygrométrique" aligned with the décret décence and usable in a CDC or tribunal dispute
  - (d) integrations or partnerships with Rentila, Qalimo, BailFacile, Ublo and Imodirect, or with agences
- UK Awaab's Law vendors show buyers will pay about £100–£200 per home per year when regulation forces it. France lacks that forcing function, so pricing for private landlords likely needs to be lower and tied to dispute and deposit savings. This is an inference.
- Privacy and GDPR: sensors must be declared to tenants (Layla's guidance). Behavioural attribution raises CNIL proportionality questions that a French player must design for. This is an inference; no CNIL source was retrieved.

### Gaps
- No evidence found that Rentila, Qalimo, BailFacile, Ublo or Imodirect have or plan sensor features. This needs direct checks.
- No product found claiming AI attribution of tenant behaviour vs building defect in France or the UK. This is search-based, so absence is not proof.
- The CNIL position on in-dwelling sensors in rentals and current décret décence humidity provisions were not retrieved.
