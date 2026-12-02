# Humidity / mould-risk monitoring for French rental housing: technical feasibility and privacy/legal constraints

Research note, 2 December 2026. Method: web search; direct page fetches failed for cnil.fr, www.cnil.fr and discovery.ucl.ac.uk because those hosts are blocked in this session's network. Some CNIL and UCL content below therefore comes from search-result extracts of the primary documents, not a full read. Treat exact wording as needing a check against the source PDF.

## (a) Hardware options, data quality, integration routes and cost per dwelling

### Takeaway
Consumer Zigbee/BLE/Thread sensors cost €5–30 each and claim ±2–3 % RH. They usually need a hub plus the tenant's Wi-Fi or a 4G router. LoRaWAN sensors (~€47–60 each, ±3 % RH, 5–10-year battery) plus a 4G gateway (~€470) avoid the tenant's network but cost much more per dwelling unless one gateway covers a whole building. For a software-only product, a few hardware SKUs plus a vendor-agnostic ingestion layer (Zigbee2MQTT/MQTT, LoRaWAN network-server webhooks) is technically feasible. Sensor accuracy (±2–3 % RH) is coarse compared with the mould thresholds that matter (75–80 % surface RH).

### Cited Findings
**Zigbee**
- Sonoff SNZB-02D (Zigbee, LCD): ±0.2 °C and ±2 % RH, range 5–95 % RH non-condensing, CR2450 cell, data refresh every 5 s, about 2 years of battery life — [Sonoff product page](https://sonoff.tech/en-tr/products/sonoff-snzb-02d-zigbee-lcd-smart-temperature-humidity-sensor); [CNX Software review](https://www.cnx-software.com/2023/05/06/sonoff-snzb-02d-review-a-zigbee-temperature-humidity-sensor-with-a-2-5-inch-display/); [raspberry.tips review](https://raspberry.tips/en/?p=10984)
- In a 3-day CNX test, the SNZB-02D gave "quite accurate" temperature and humidity readings. This is an informal test, not a lab calibration — [CNX Software](https://www.cnx-software.com/2023/05/06/sonoff-snzb-02d-review-a-zigbee-temperature-humidity-sensor-with-a-2-5-inch-display/)
- SNZB-02WD: an IP65 variant, usable in bathrooms or outdoors — [Sonoff SNZB-02WD](https://sonoff.tech/en-pl/products/snzb-02wd-ip65-zigbee-lcd-smart-temperature-humidity-sensor); [Sonoff help](https://help.sonoff.tech/docs/snzb-02wd)
- Aqara T1: Sensirion sensor, about ±3 % RH and ±0.3 °C, about £19.99 / $29.99, also measures air pressure. A US retailer listing says it requires an Aqara Hub — [Komplett](https://www.komplett.no/product/1300222/hjem-fritid/alarm-sikkerhet/sensorer/aqara-temperature-and-humidity-sensor-t1); [Lowe's](https://www.lowes.com/pd/Aqara-White-Smart-Compatible-Room-sensor/5015747557); [T3 via inkl](https://www.inkl.com/news/ikea-timmerflotte-review-a-budget-friendly-sensor-that-monitors-your-home-environment)
- User reports on the Aqara T1 are mixed: one saw a 0.6 °C offset against a reference thermometer, another found three units read identically — [Galaxus/Digitec Q&A and reviews](https://www.digitec.ch/en/s1/product/questions/aqara-temperature-and-humidity-sensor-t1-thermometers-hygrometers-38943911); [Verkkokauppa reviews](https://www.verkkokauppa.com/en/product/908776/Aqara-Temperature-and-Humidity-Sensor-T1-Temperature-and-Hum/reviews)

**Matter/Thread**
- IKEA TIMMERFLOTTE (IKEA's Matter-era T/H sensor): £5 UK / $9.99 US, which T3 calls "arguably one of the best ... for the price". I found no published accuracy spec — [T3 review via inkl](https://www.inkl.com/news/ikea-timmerflotte-review-a-budget-friendly-sensor-that-monitors-your-home-environment)

**BLE**
- Xiaomi LYWSD03MMC: an open-source pvvx firmware exists, and a Zigbee conversion is listed in the Zigbee2MQTT device DB ("LYWSD03MMC-z") — [GitHub pvvx fork](https://github.com/HarrPerson/ATC_MiThermometer_pvvx-); [Zigbee2MQTT LYWSD03MMC-z](https://zigbee2mqtt.io/devices/LYWSD03MMC-z.html); [Zigbee2MQTT LYWSD03MMC](https://www.zigbee2mqtt.io/devices/LYWSD03MMC.html)
- The pvvx project claims more than 1 year of battery life on a CR2032 and more than 3 years on a CR2450 — [Hackaday 2024](https://hackaday.com/2024/12/21/custom-firmware-for-even-cheaper-bluetooth-thermometers)
- Supply-chain caveat: the pvvx project warns that LYWSD03MMC hardware B1.6, sold since March 2025, is "not recommended for purchase" because of high current draw and a low-contrast display, and that firmware 2.1.1_0159 is temporarily unsupported — [pvvx fork README](https://github.com/HarrPerson/ATC_MiThermometer_pvvx-)
- A retailer's "0.1 % RH accuracy" claim for the LYWSD03MMC is really a resolution figure. I found no independent humidity accuracy test — [aio.lv listing](https://aio.lv/en/product--xiaomi-lywsd03mmc--11159423.md)
- Price: about NZ$16.5–19 in one listing — [PB Tech NZ](https://www.pbtech.co.nz/product/HOMMIX27012?pg=4)

**LoRaWAN**
- Milesight EM300-TH: ±3 % RH between 10 and 90 % RH (±5 % outside that range), ER18505 4000 mAh Li-SOCl2 battery with an optional 8000 mAh pack. Datasheet-based listings say up to 5 years of battery life; Milesight marketing says up to 10 years — [Milesight product page](https://www.milesight.com/iot/product/lorawan-sensor/em300-th); [Datasheet (Spectra)](https://spectra.de/media/1f/ee/d8/1639734738/Datasheet-EM300-TH.pdf); [Helium docs](https://docs.helium.com/network-iot/devices/ready-to-use/milesight-iot/em300-th)
- EM300-TH price: €46.90 ex-VAT in Germany; about US$58 ex-VAT in the EU868 version — [iot-shop.de](https://iot-shop.de/en/shop/mil-em300-th-milesight-em300-th-temperature-humidity-5053); [connectedthings.store](https://connectedthings.store/gb/lorawan-sensors/outdoor-environmental-sensors/milesight-waterproof-temperature-humidity-sensor.html)
- Milesight UG65 LoRaWAN gateway, 4G version (UG65-L08GL-868M-EA): €470.40 incl. VAT at the French reseller Domadoo; about £530 in the UK. Non-cellular versions cost about US$340–470 — [Domadoo](https://www.domadoo.fr/sv/gateways-lorawan/8595-milesight-lora-4g-lte-gateway-med-extern-antenne.html); [PriceSpy UK](https://pricespy.co.uk/product.php?p=12660458); [MCCI store](https://store.mcci.com/products/milesight-ug65-semi-industrial-lorawan-gateway)

**UK social-housing reference devices**
- Aico Ei1020 (T/H) and Ei1025 (T/H/CO₂) environmental sensors, humidity range 15–95 %, connected through the HomeLINK gateway — [Aico environmental sensors](https://aico.co.uk/blog/what-are-environmental-sensors); [Screwfix Ei1020](https://www.screwfix.com/p/aico-ei1020-temperature-humidity-environmental-sensor/334ak)
- Switchee is a thermostat-form-factor device with humidity, temperature and air-pressure sensors, combined with external weather data — [Switchee mould page](https://switchee.com/mould/); [NHG case](https://www.nhg.org.uk/connections/how-data-can-help-tackle-damp-and-mould/)

### Inferences
- Cost per dwelling (hardware only, ex-installation and ex-SIM):
  - **Zigbee kit:** 2–3 × Sonoff/IKEA sensors (~€5–20 each) + a USB coordinator or hub (~€20–40, not price-verified here) + a host (Pi or a 4G router, unpriced) ≈ €60–150. This depends on the tenant's Wi-Fi unless a 4G router is added.
  - **LoRaWAN, one gateway per dwelling:** 3 × €47 + €470 ≈ €610, which is uneconomic. With one UG65 shared across a building of 20–50 flats, the gateway share drops to roughly €10–25 per flat, so total hardware is about €150–175 per dwelling. Indoor LoRa penetration through concrete floors would need a site survey.
- LoRaWAN is the only option in this set that clearly avoids the tenant's Wi-Fi and network. Data flows: sensor → shared gateway (4G backhaul) → network server (TTN / ChirpStack / Orange Live Objects) → webhook/MQTT into the product. That separation from the tenant's own network may also help the privacy framing.
- ±2–3 % RH sensor accuracy is close to the 5 % margin between "OK" and "mould risk" at surface level, so per-sensor offset calibration (for example, against a reference on install) and trend-based scoring are more robust than absolute thresholds.
- Consumer devices bring supply-chain churn (the Xiaomi B1.6 problem) and vendor-cloud dependence (Aqara hub, Tuya cloud). For a B2B product, LoRaWAN sensors or Zigbee via Zigbee2MQTT on landlord-owned hardware reduce that risk.

### Gaps
- Prices and EU availability of the Nexelec (France), Elsys ERS and Adeunis T/H sensors were not retrieved. Elsys and Nexelec are commonly used in French social housing, but I have no citation for that.
- Orange Live Objects LoRaWAN subscription pricing and TTN fair-use limits were not retrieved.
- I found no published accuracy specs for the IKEA TIMMERFLOTTE, no independent lab comparison of the cheap sensors, and no data on drift over time.
- Tuya Cloud and Aqara developer API terms and rate limits were not researched.

## (b) Mould-risk science and algorithms; separating occupant behaviour from building defects

### Takeaway
The established toolkit is:
- **Surface-RH thresholds:** IEA Annex 14 / EN ISO 13788 surface criteria around 80 %.
- **Dynamic growth models:** the VTT/Finnish mould index (0–6) driven by hourly T/RH.
- **Two diagnostic indices that split responsibility:** the temperature factor fRsi (a building fabric / thermal bridge indicator) and the internal vapour pressure excess, VPE (moisture production versus ventilation).

UCL (Rovas et al.) and others combine these to separate envelope, ventilation, heating and occupant causes. ML papers exist (Leeds Beckett XAI on 2,073 inspections), but I found no peer-reviewed LLM-based approach. UK vendors publish their inputs but not their formulas.

### Cited Findings
**Growth models and thresholds**
- The VTT model (Hukka & Viitanen 1999, *Wood Sci. Technol.* 33) is a differential-equation model of a mould index from 0 to 6 driven by hourly temperature and RH. The updated Finnish model adds material sensitivity classes and is implemented in WUFI-Bio and WUFI-VTT — [Hukka & Viitanen DOI](https://www.doi.org/10.1007/S002260050131); [TUT Finnish mould model](https://research.tuni.fi/buildingphysics/finnish-mould-growth-model/); [Künzel ORNL workshop](https://web.ornl.gov/sci/buildings/2016/docs/presentations/workshops/workshop-5/Workshop5_Kuenzel_Eval.pdf)
- Critical RH for mould growth is about 75–80 % on sensitive materials such as wood. Depending on temperature, exposure time and surface, the threshold ranges from 80 to 95 % — [Viitanen et al.](https://trepo.tuni.fi/bitstream/10024/128620/1/Viitanen_Development_of_an_improved_model_for_mould_growth_Modelling.pdf); [Viitanen, core.ac.uk](https://core.ac.uk/download/322402103.pdf); [Ojanen et al., material sensitivity](https://trepo.tuni.fi/bitstream/10024/128548/1/Ojanen_Classification_of_material_sensitivity_New_approach_for_mould_growth_modelling.pdf)
- A single critical-RH threshold overestimates risk because time and temperature also matter, so dynamic damage functions are preferred — [English Heritage, testing damage functions](https://www.english-heritage.org.uk/siteassets/home/learn/conservation/collections-advice--guidance/testing-damage-functions-for-mould-growth.pdf)
- IEA Annex 14-derived surface-RH criteria used by UCL for DCLG: daily average 90 %, weekly 79 %, monthly 70 %, with the caveat that "there is still some uncertainty with regards to the exact, optimal Annex 14 criteria" — [UCL Bartlett, RH in dwellings](https://www.ucl.ac.uk/bartlett/environmental-design/relative-humidity-dwellings); [IEA EBC Annex 14 guidelines](https://annex53.iea-ebc.org:443/Data/publications/EBC_Annex_14_guidelines_and_practice.pdf)
- EN ISO 13788:2012 (confirmed in 2023) gives the method for the critical internal surface temperature, below which mould growth is likely, from internal T and RH. It also has an informative annex on internal humidity classes — [ISO 13788:2012](https://www.iso.org/standard/51615.html); [iTeh sample](https://cdn.standards.iteh.ai/samples/22203/9af8a82659944443b0873c17f99960e7/ISO-13788-2001.pdf)
- BS 5250:2011 is the UK code of practice for condensation control — [BSI](https://knowledge.bsigroup.com/products/code-of-practice-for-control-of-condensation-in-buildings-1); [BS 5250 PDF copy](https://uploads-ssl.webflow.com/6422f4a5557fa2bef80dc4d4/643691cc6cfcbd06d48254e4_5250-2011-code-for-control-of-condensation-in-buildings.pdf)

**Diagnosing the cause**
- Rovas et al. (UCL, IAQVEC 2019), "Novel methodology for diagnosis of causes associated with mould growth in dwellings", monitored homes with and without mould. It linked mould growth to envelope thermal quality, ventilation, heating regime and occupant behaviour, using indicators in ranges such as fRsi 0.65–0.75 and VPE 0.6–0.9 kPa (from the search extract; full text not fetched) — [UCL Discovery](https://discovery.ucl.ac.uk/10085819/1/Rovas_Novel%20methodology%20for%20diagnosis%20of%20causes%20associated%20with%20mould%20growth%20in%20dwellings_VoR.pdf)
- Lopez-Arce et al. (UCL, 2020) define a building moisture index (BMI) and a systematic diagnostic procedure. It combines environmental monitoring data with physical evidence, damage surveys and occupant questionnaires — [UCL Discovery](https://discovery.ucl.ac.uk/10108026/1/Lopez-Arce2020_Article_BuildingMoistureDiagnosisProce.pdf)
- University of Leeds HomeLINK final report (social housing, sensors plus tenant surveys):
  - Sensors indicated that more homes were at damp/mould risk than tenants reported.
  - Hard-to-heat homes aligned with fuel-poverty indicators and property attributes, including repairs.
  - Landlords tend to "apportion culpability to tenants".
  - [White Rose eprints](https://eprints.whiterose.ac.uk/id/eprint/186304/1/Final_Report_Homelink.docx)
- Satish & Lannon (Cardiff) frame mould in Welsh social housing as an interaction of moisture, ventilation, heating, fuel poverty, maintenance and "everyday moisture-generating routines" — [ORCA Cardiff](https://orca.cardiff.ac.uk/id/eprint/190392/1/B4P_A4_125.pdf)
- Aziz et al. (Leeds Beckett) built an ML damp-risk predictor from 2,073 inspection records, using SHAP explainability and causal analysis to attribute risk to building versus household features — [Leeds Beckett eprints](https://eprints.leedsbeckett.ac.uk/id/eprint/12036/1/APredictiveModelForDampRiskInEnglishHousingWithExplainableAiPV-AZIZ.pdf)
- Other related UK work: an Exeter sensor study identifying households at increased mould risk, and Northumbria/BIM Academy smart-sensor work with Your Homes Newcastle — [Exeter news](https://news.exeter.ac.uk/?p=5341); [Northumbria press release](https://newsroom.northumbria.ac.uk/pressreleases/smart-sensors-could-transform-how-buildings-are-designed-and-lived-in-2835917.pdf)

**UK vendors' scoring descriptions (inputs and outputs only)**
- **Switchee:**
  - Mould Risk comes from on-device humidity, temperature and pressure sensors plus external weather, scored low/medium/high. The formula is not published.
  - NHG (the housing provider in the case) reviews homes that stay high-risk for 4 or more weeks, and sees a direct correlation between cold outdoor weather and the number of high-risk homes.
  - In a vendor triage document, 55 % of Switchee-flagged high-risk properties at Thamesmead already had visible mould.
  - [Switchee mould](https://switchee.com/mould/); [Switchee Mould IQ](https://switchee.com/mould-iq); [NHG](https://www.nhg.org.uk/connections/how-data-can-help-tackle-damp-and-mould/); [Switchee best practice triage PDF](https://switchee.com/wp-content/uploads/2023/04/Best-practice-of-mould-triaging.pdf)
- **Aico HomeLINK:**
  - The "Damp and Mould Risk Insight" is based primarily on T and RH (plus CO₂ on the Ei1025) and gives room- or property-level risk.
  - A "Super Insight" combines natural ventilation, heating patterns and humidity surges to indicate the "most likely causes". Thresholds and weightings are not published.
  - [Aico mould prevention](https://www.aico.co.uk/mould-prevention); [HomeLINK analytics part 2](https://www.aico.co.uk/blog/homelink-analytics-part-2-insights-for-property-maintenance-and-indoor-environment/); [Aico disrepair blog](https://www.aico.co.uk/blog/identifying-disrepair-with-homelink-environmental-sensors)
- ResiSure: no public methodology retrieved (see Gaps).

### Inferences
These are proposed algorithm designs based on standard building physics. They are not taken from a single source.

1. **Estimate surface conditions:** convert room air T/RH to vapour pressure, take outdoor T from a weather API, and compute θsi = θe + fRsi·(θi − θe) for an assumed or calibrated fRsi. Corner/thermal-bridge spots typically have fRsi ≈ 0.5–0.7, versus about 0.9 or more for insulated walls. That gives a surface RH estimate, which then feeds Annex 14 thresholds and the VTT index.
2. **Separate causes with VPE and fRsi:**
   - High VPE (indoor minus outdoor vapour pressure) points to moisture production or ventilation: occupancy, cooking or laundry, or a faulty VMC.
   - Normal VPE with persistent risk points to fabric: a thermal bridge or low indoor temperature.
   - Low indoor T with normal VPE suggests under-heating or fuel poverty.
3. **Signal patterns:**
   - Sharp, short RH spikes that decay within about 1 hour indicate showers or cooking. Their decay rate is a proxy for extraction or VMC performance.
   - Elevated RH baselines that persist regardless of occupancy rhythm, or rise after rain (correlate with weather API rainfall), suggest leaks, penetrating damp or rising damp.
4. **Accuracy limits:** fRsi cannot be measured with room-air sensors alone. Getting a real value needs a surface probe or IR spot measurement at install, or back-calculation from a condensation event. Any "defect vs behaviour" attribution is probabilistic and should be framed as triage, not proof. This matters legally in disputes about tenant blame, given the Leeds finding on landlords attributing culpability to tenants.
5. **Privacy conflict:** the behaviour-attribution features (shower spikes, cooking events) are exactly the signals that reveal occupancy and daily routines. This conflict is the central design issue that links sections (b) and (c).

### Gaps
- The exact EN ISO 13788 Annex A humidity-class VPE values and the "fRsi ≥ 0.75" design criterion were not verified from the standard text. Search did not return the table. Commonly cited values (for example, a 5-class VPE scheme and fRsi,min 0.70 in DIN 4108 / 0.75 in UK guidance) must be checked against the standard.
- The Rovas paper's full text could not be fetched (host blocked), so its sample size and accuracy are unknown.
- Fraunhofer IBP isopleth systems (LIM B0/B1/B2, Sedlbauer) were not retrieved.
- No academic or commercial LLM-based mould diagnosis was found. Treat any such claim as unverified.
- ResiSure's methodology was not retrieved.

## (c) GDPR/CNIL constraints on monitoring a tenant's home

### Takeaway
T/H time series from inside an occupied dwelling, linked to an address or lease, are personal data: they relate to an identifiable household and can reveal presence and routines, as CNIL reasoning on Linky load curves shows. The CNIL's 2025 social-housing guidance draft has a dedicated fiche (no. 13) on connected objects. It distinguishes two cases:
- **Data stays inside the home**, accessible only to the tenant: limited risk.
- **Data leaves the home** to the landlord: the landlord is controller and must do a prior risk analysis.

The 2018 CNIL DPIA list and criteria (systematic monitoring of individuals) make a DPIA prudent if not mandatory. Imposing sensors by lease clause is legally fragile under art. 9 Code civil and the landlord's duty of quiet enjoyment. No French court decision on landlord-imposed sensors was found.

### Cited Findings
**Personal-data status and the Linky precedent**
- In deliberation no. 2012-404 (15 Nov 2012), the CNIL said a load curve at 10-minute intervals can reveal wake-up and bedtime, absence periods, hot-water volume and number of occupants — [Assemblée nationale QE 26750 citing the CNIL](https://www.assemblee-nationale.fr/dyn/15/questions/QANR5L15QE26750.pdf); [CNIL recommandation compteurs communicants](https://www.cnil.fr/sites/cnil/files/2023-10/recommandation_compteurs_communicants.pdf)
- For Linky, express consent is needed to upload the fine-grained load curve to the distribution operator's system and to pass it to third parties. Local storage in the meter is the default, subject to the user's objection — [Assemblée nationale QE 3465](https://www.assemblee-nationale.fr/dyn/15/questions/QANR5L15QE3465.pdf); [CMS Francis Lefebvre](https://cms.law/en/fra/legal-updates/les-compteurs-linky-eclairage-sur-la-necessite-de-recueillir-le-consentement-des-consommateurs)
- In February 2020, the CNIL issued formal notices to EDF and ENGIE: consent to collect the load curve was not fully compliant (not specific or informed enough), and retention periods were excessive — [Next.ink](https://next.ink/news/108687-compteurs-linky-et-rgpd-cnil-met-en-demeure-edf-et-engie.htm); [Dalloz Actualité, CNIL communiqué 11 Feb 2020](https://www.dalloz-actualite.fr/document/cnil-communique-11-fevr-2020); [CNIL compteurs communicants compliance pack](https://Www.cnil.Fr/sites/cnil/files/typo/document/Pack_de_Conformite_COMPTEURS_COMMUNICANTS.pdf)
- **Academic evidence that T/H can reveal occupancy:**
  - Room T, RH and CO₂ predicted bedroom occupancy with 94 % accuracy.
  - Inexpensive indoor-climate sensors achieved high occupancy-detection accuracy in a residential building.
  - Adding T and RH to other sensors improves occupancy detection.
  - CO₂ alone did worse (about 65 % in one pilot).
  - [UAlberta CSME 2023](https://sites.ualberta.ca/%7Emahdi/Docs\CSME-2023_Occupancy%20detection_UAlberta.pdf); [Aalborg University, Sustainability 14:14644](https://vbn.aau.dk/files/525118284/sustainability_14_14644.pdf); [Springer Neural Comput. Appl. 2023](https://link.springer.com/article/10.1007/s00521-023-09162-z); [Aarhus University ebook](https://ebooks.au.dk/aul/catalog/download/455/312/1866?inline=1)

**CNIL social-housing guidance (2025)**
- In 2025 the CNIL ran a public consultation (now closed) on 10 social-housing fiches, 3 thematic fiches and draft référentiels (gestion locative, demandes de logement social) — [CNIL consultation page](https://cnil.fr/fr/logement-social-consultation-publique-de-la-cnil-sur-des-projets-de-fiches-et-de-referentiels); [CNIL draft référentiels](https://cnil.fr/fr/logement-social/projet-de-referentiels); [CNIL Le logement social](https://cnil.fr/fr/le-logement-social)
- A final référentiel on gestion locative has been announced as published — [CNIL publication du référentiel gestion locative](https://cnil.fr/fr/publication-du-referentiel-relatif-la-gestion-locative); [draft PDF](https://www.cnil.fr/sites/default/files/2025-11/projet-referentiel_gestion_locative.pdf)
- **Fiche 13 (objets connectés: volets, chauffage, interphones, sondes)**, from the search extract:
  - "deux situations doivent être distinguées par le bailleur, selon que les données sortent ou non du logement. Lorsque les données restent dans la sphère privée et n'ont vocation à être accessibles qu'au seul locataire, les risques sur les droits et libertés sont limités."
  - When data is collected from outside the home or leaves the private sphere, the landlord must carry out a prior analysis.
  - [CNIL logement social fiche 13](https://www.cnil.fr/sites/default/files/2025-11/logement_social-fiche13.pdf)
- **General principles in the CNIL social-housing fiches:**
  - Minimisation: no collection "au cas où".
  - The landlord is usually the controller, and IT providers are processors, which requires an art. 28 contract.
  - [CNIL fiche 02](https://www.cnil.fr/sites/default/files/2025-11/logement_social-fiche02.pdf); [CNIL fiche 04](https://www.cnil.fr/sites/default/files/2025-11/logement_social-fiche04.pdf)

**DPIA**
- The CNIL list of processing that requires a DPIA (deliberation 2018-327, 11 Oct 2018) has 14 types, including processing that constantly monitors people. Outside the list, a DPIA is required when 2 of the 9 EDPB/WP29 criteria are met, and "systematic monitoring" is one of those criteria — [CNIL liste AIPD requise](https://www.cnil.fr/fr/liste-traitements-aipd-requise); [PDF v2](https://www.cnil.fr/sites/default/files/atoms/files/liste-traitements-avec-aipd-requise-v2.pdf); [CNIL AIPD infographic](https://www.CNIL.fr/sites/cnil/files/atoms/files/infographie_aipd.pdf)

**Tenancy law: vie privée and jouissance paisible**
- The Cour de cassation has used art. 9 Code civil (respect for private life) to sanction a landlord who entered the leased premises without authorisation. Lease clauses granting a general, permanent right of visit are deemed unwritten — [123loger](https://www.123loger.com/blog/droit-respect-vie-privee-location-surveillance-visites-clauses-abusives/); [Kohen Avocats on landlord access, Civ. 3e 2023–2026](https://kohenavocats.fr/2026/08/10/acces-bailleur-logement-locataire-travaux-visites-refere-serrurier-civ3-2023-2026/)
- Civ. 3e, 16 Oct 2025, no. 24-16.682 restates the landlord's obligations to deliver a decent dwelling and ensure quiet enjoyment throughout the lease (art. 6 loi 1989) — [MACSF](https://macsf.fr/vie-pratique/habitation/jouissance-paisible-logement-obligations-bailleurs-locataires); [Kohen Avocats](https://kohenavocats.fr/?p=2155547)
- A law-firm analysis of a landlord-imposed connected lock concludes that the tenant can refuse, invoke data rights, and complain to the CNIL or the court: "le locataire ne vit plus chez lui, il vit sous le regard de son bailleur". This is practitioner opinion, not case law — [Kohen Avocats](https://kohenavocats.fr/?p=2152115)
- Practitioner sources on landlord cameras stress case-by-case proportionality — [Bailfacile](https://www.bailfacile.fr/actualites/cameras-de-surveillance-nouveau-casse-tete-juridique-des-bailleurs); [PAP](https://www.pap.fr/locataire/durant-bail/camera-alarme-locataire-ce-que-vous-avez-vraiment-le-droit-dinstaller-chez-vous/a27808)
- Parliamentary questions on connected devices in rentals exist (16th and 17th legislatures); content not retrieved — [AN QE 14588](https://www.assemblee-nationale.fr/dyn/16/questions/QANR5L16QE14588.pdf); [AN QE 2315 (17th leg.)](https://questions.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE2315.pdf)

### Inferences
**Legal basis.** These are reasoned options and need legal counsel.
- **Consent (art. 6(1)(a)):** fragile in a landlord–tenant relationship because of the power imbalance and the "freely given" test. It must be withdrawable without detriment. That rules out a mandatory lease clause as a consent mechanism.
- **Legitimate interest (art. 6(1)(f)):** maintaining a decent dwelling and preventing damp and disrepair is arguable, but needs a documented balancing test, a right to object (art. 21), and strong minimisation.
- **Legal obligation / public task:** possible for social landlords only if a specific text requires monitoring. None was found.
- The Linky precedent points toward express consent for fine-grained data leaving the home.

**Privacy-by-design pattern aligned with fiche 13**
- Process locally or at the edge and send only aggregated risk indicators to the landlord (daily mould index, VPE class, hours above 80 % surface RH), not raw 5-minute series.
- Give raw data only to the tenant, for example through a tenant app.
- Use coarse sampling for anything shared, avoid CO₂ and motion sensors, and set short retention.
- Disclose the occupancy-inference risk in the DPIA.
- This keeps the landlord-facing data closer to the fiche 13 "data stays in the private sphere" case.

**Information duties (art. 13 GDPR)**
- A tenant notice giving controller, purposes, basis, recipients (vendor as processor), retention, rights, and CNIL complaint route.
- Physical labelling of the sensors.

**Lease clause**
- A clause forcing sensors that transmit data is likely challengeable as an infringement of art. 9 Code civil and quiet enjoyment, especially if the data reveals presence.
- Safer: an opt-in rider (avenant), a tenant-owned display, and a right to switch off transmission.
- Behaviour-attribution outputs ("tenant dries laundry indoors") used against the tenant in disputes raise fairness and purpose-limitation issues. Present them as building-diagnosis triage.

**Product structure (SaaS)**
- The landlord is controller and the SaaS vendor is processor (art. 28 DPA).
- If the vendor reuses data to train models across clients, it becomes a controller for that purpose and needs its own legal basis.

### Gaps
- The full text of CNIL fiche 13, the final 2025/2026 versions of the social-housing fiches, and the gestion locative référentiel were not read; cnil.fr fetches were blocked. Check the exact recommendations on legal basis, retention, granularity, and whether a DPIA is expressly required.
- No CNIL sanction or decision specifically on humidity or environmental sensors in social housing was found. No French court decision on lease clauses imposing sensors was found.
- EDPB guidelines on IoT or smart homes and the text of art. 6 loi 89-462 were not retrieved for direct citation.
- Whether the "décence" decree (moisture/ventilation criteria) or the 2025 Awaab's-Law-style proposals in France create a legal-obligation basis for monitoring was not researched.
