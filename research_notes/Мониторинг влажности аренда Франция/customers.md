# Customer segments, buying processes and willingness to pay: humidity/mould monitoring of rental housing in France (as of Dec 2026)

Method note: these findings come from web searches run on 2 Dec 2026. Direct fetches of minut.com, switchee.com, insidehousing.co.uk and cnil.fr failed because those hosts are blocked in this session's network, so their figures come from search-result snippets and need checking before reuse. Anything marked **[Estimate]** is my own inference, not a sourced fact.

## Cross-segment context: the size of the problem and the regulatory drivers

### Takeaway
Damp is a large, widespread problem in France. It is the most frequent home-insurance claim, and it is increasingly litigated against landlords, social landlords included. The DPE rules squeeze private landlords. France has no equivalent of the UK's Awaab's Law, which forces social landlords to act on damp.

### Cited Findings
- About 20% of French dwellings show damp on some walls and 8.5% have water infiltration (INSEE 2013 data, cited in a ministerial answer). INSEE's 2006 data found tenants about twice as exposed as owner-occupiers. — [Assemblée nationale QE 3353](https://questions.assemblee-nationale.fr/dyn/16/questions/QANR5L16QE3353.pdf)
- ANSES puts the share of dwellings with visible mould at roughly 14 to 20%. When mould comes from a faulty VMC (mechanical ventilation), leaky joinery or a leak inside the dwelling, the landlord is liable. — [Manda guide](https://www.manda.fr/ressources/articles/mon-locataire-se-plaint-des-moisissures-que-faire)
- A 2024 PLFSS amendment (withdrawn) stated that one dwelling in five in France has damp problems. — [Assemblée nationale amendment CF248](https://www.assemblee-nationale.fr/dyn/17/amendements/0325/CION_FIN/CF248.pdf)
- Recent case law against social landlords, as reported by a law firm: Tribunal judiciaire de Rennes, 3 Aug 2026, ordered a social landlord to bring dwellings into compliance under daily penalty (astreinte); Tribunal judiciaire de Paris, 16 Apr 2026, ordered a social landlord to treat mould and install ventilation. — [Kohen Avocats](https://kohenavocats.fr/2026/09/18/logement-humide-moisissures-locataire-travaux-baisse-loyer-recours-2026/) (a law firm's marketing blog; not checked against primary judgments)
- The tenant-side legal marketplace is active: in autumn 2026 a Paris law firm published several articles on forcing landlords to fix damp, cut the rent and pay compensation. — [Kohen Avocats](https://kohenavocats.fr/2026/10/11/humidite-moisissures-logement-paris-forcer-bailleur-travaux-baisse-loyer-2026/)
- DPE (energy performance certificate) rules: renting out G-rated dwellings has been banned since 1 Jan 2025, for new, renewed or tacitly renewed leases. F-rated dwellings are banned from 1 Jan 2028, and their rents are frozen in the meantime. — [Service-public.fr](https://www.service-public.gouv.fr/particuliers/actualites/A17975?lang=fr); [SeLoger](https://edito.seloger.com/materiaux-equipements/energie/nouvelles-interdictions-de-location-logements-un-dpe-f-g-article_10)
- About 646,000 private-rental G-rated dwellings were affected by the 2025 ban (stock as of 1 Jan 2023). About 4.2 million main residences (around 14%) were still rated F or G on 1 Jan 2024. — [Assemblée nationale rapport l17b0478](https://www.assemblee-nationale.fr/dyn/17/rapports/cion-eco/l17b0478_rapport-fond.pdf)
- Between 2021 and 2023, rental listings fell 22% for A–D apartments and 33% for F/G apartments, according to a search summary of Assemblée nationale questions. I could not confirm which document holds the figure. — [Assemblée nationale QE 7573](https://questions.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE7573.pdf)

### Inferences
- **[Estimate]** Insulation retrofits made under DPE pressure often worsen condensation when ventilation is not upgraded too. This gives a natural "post-renovation humidity check" pitch to private landlords and social landlords. The pitch is my inference; I found no source quantifying it for France.
- France has no Awaab's Law, so for French social landlords the main driver is litigation and tenant-association pressure (CLCV), not a statutory deadline. That likely makes French sales cycles slower than in the UK.

### Gaps
- I found no recent official figure (after 2020) for the share of French tenants complaining of damp.
- I found no French statistic on how often damp is the subject of a deposit dispute.

## Bailleurs privés (individual landlords)

### Takeaway
Individual landlords are price-sensitive. They already pay about €50–€140 per year for a whole landlord-management suite. Damp mainly hurts them through deposit disputes, which they lose without documented evidence, and through DPE/decency exposure. A pure-software add-on would probably have to cost a few euros per month per dwelling, or ride on an existing tool or insurer.

### Cited Findings
- BailFacile: €9.99/month per property on an annual plan (€119.88/year), €12.99 monthly; €13.99/month for 2 properties; quote for 3 or more. — [lafabriquedunet / bailpdf summaries](https://bailpdf.com/gestion-locative/bailfacile); [BailFacile tarifs](https://www.bailfacile.fr/tarifs) (official page not fetched)
- Rentila: free for 1 unit (limited to 2 tenants and 50 MB); full subscription about €119 HT/year (€142.80 TTC) for unlimited units, according to competitor Gererseul's check on 15 Sep 2026. An App Store listing shows a "Gold" annual plan at €129.99. — [Gererseul vs Rentila](https://www.gererseul.com/comparatif/gererseul-vs-rentila/); [App Store](https://apps.apple.com/FR/app/id403695251)
- Qalimo: sources conflict. €49 TTC per property per year for 1–7 units (€147 for 3, €245 for 5) per Hackceleration; Gererseul cites €4.90/month entry and a €34.30/month Pro plan; Appvizer says "on request". — [Hackceleration](https://hackceleration.com/fr/labs/meilleur/logiciel-gestion-locative); [Gererseul vs Qalimo](https://www.gererseul.com/comparatif/gererseul-vs-qalimo/); [Appvizer](https://www.appvizer.fr/operations/gestion-locative/qalimo)
- The alternative, delegating to an agency, typically costs 5–10% TTC of rents collected (some guides say 4–10% or 6–9%). Online agencies undercut this: Manda 4.9% TTC (minimum €29.90), Imodirect flat €39.90/month. — [Manda](https://www.manda.fr/ressources/articles/frais-de-gestion-locative); [Manda comparatif](https://www.manda.fr/ressources/articles/les-meilleures-agences-de-location-en-france)
- Unpaid-rent insurance (GLI) costs about 2.5–5% of annual rent including charges, or roughly €25–€42/month for €1,000 rent. The premium is deductible from property income under the régime réel tax regime. — [Reassurez-moi](https://reassurez-moi.fr/guide/assurance-loyer-impaye/cout); [Selectra](https://selectra.info/assurance/assurance-loyer-impaye/prix)
- Deposit rules: the deposit must be returned within 1 month if the exit inventory matches the entry inventory, 2 months otherwise. No deduction is possible without a contradictory exit inventory. Damage must appear at exit and not at entry, and deductions must be justified with invoices, inventories or a commissaire de justice report; courts are split on whether a quote suffices. — [justice.fr](https://www.justice.fr/fiche/depot-garantie-bail-habitation); [PAP](https://pap.fr/bailleur/fin-bail/qu-est-ce-que-le-proprietaire-peut-retenir-sur-la-caution/a23415); [ANIL](https://anil.org/documentation-experte/analyses-juridiques-jurisprudence/analyses-juridiques/analyses-juridiques-2010/retenue-sur-le-depot-de-garantie-et-dedommagement-du-bailleur)
- UFC-Que Choisir has a documented dispute in which "traces d'humidité" noted at exit were contested by the tenant ("arguments moisis"). — [Que Choisir action locale](https://www.quechoisir.org/action-locale-ufc-que-choisir-locataire-versus-proprietaire-des-arguments-moisis-n97500/)
- Landlord tools already publish mould content aimed at their landlord users, which shows the topic is a recognised pain point. — [BailFacile guide moisissure](https://www.bailfacile.fr/guides/moisissure-location); [Gererseul](https://www.gererseul.com/moisissure-location/)
- Only 35% of owners hold two or more dwellings (INSEE-based analysis via search summary), so most private landlords hold very small portfolios. — [BailFacile "gérer seul"](https://www.bailfacile.fr/guides/gerer-seul) (secondary)

### Inferences
- **[Estimate]** Price ceiling for a pure-software humidity add-on aimed at individual landlords: about €2–€5 per dwelling per month. That is 20–50% of what they pay for an entire management suite (€4–€12/month). Sensor hardware would come on top (third-party T/H sensors at roughly €15–€40 retail; not sourced here).
- **[Estimate]** The strongest message for private landlords is evidence for deposit and decency disputes: a log showing tenant behaviour (no heating, no airing, drying laundry indoors) versus building faults. That ties to the landlord's liability for VMC or joinery faults. The legal value has limits: deductions must match the exit inventory and invoices, so sensor data supports a claim but does not replace those documents.
- **[Estimate]** Partnering with or integrating into BailFacile, Rentila, Qalimo or Gererseul as a paid add-on is probably more efficient than direct-to-landlord customer acquisition, because the market is fragmented into owners of 1–2 units.

### Gaps
- I found no reliable national share of private landlords who self-manage versus use an agency.
- I found no survey of proptech willingness to pay among French private landlords.
- I found no figure on how often humidity features in deposit litigation.

## Agences de gestion locative / administrateurs de biens

### Takeaway
Agencies earn about 5–10% of rents and add-on fees (GLI). They adopt technology "cautiously", per Bessé, and the sector is consolidating around software suites such as Septeo. Claims and complaints workflows are being digitised (in'li with WATIO). Damp is both a recurring tenant complaint and an insurance/claims workflow for them, but I found no French agency deploying humidity sensors.

### Cited Findings
- Management fees are 5–10% TTC of collected rents. They are not capped by law, unlike letting fees charged to tenants, which are capped. Agencies often sell GLI as an add-on at 2–4%. — [Manda](https://www.manda.fr/ressources/articles/frais-de-gestion-locative); [Kohen Avocats](https://kohenavocats.fr/?p=2034517); [Foncia frais](https://fr.foncia.com/frais-de-gestion-locative)
- A Bessé white paper (2022, 2nd edition) finds that administrateurs de biens adopt digital innovations "doucement", at a cautious pace but with real momentum. A 2023 edition covers digital innovation in gestion locative. — [MySweetImmo on Bessé](https://www.mysweetimmo.com/2022/11/06/besse-publie-la-2e-edition-de-son-livre-blanc-sur-la-digitalisation-des-metiers-de-ladministration-de-biens); [Bessé 2023](https://www.besse.fr/sites/default/files/2023-12/BESSE_LivreBlancImmo23_BAT_planches.pdf)
- Septeo bought INCH (collaborative tools for administrateurs de biens) in Oct 2025, so the software stack is consolidating. — [MySweetImmo](https://www.mysweetimmo.com/2025/10/28/immobilier-septeo-muscle-son-offre-adb-avec-le-rachat-dinch/)
- In June 2026, in'li (Action Logement group, intermediate rental) partnered with proptech WATIO to digitise property claims (sinistres) management. — [Presse Agence](https://presseagence.fr/paris-proptech-inli-et-watio-sassocient-pour-digitaliser-la-gestion-des-sinistres-immobiliers/)
- Topizy, an emergency-repair subscription service, extended its offer to real-estate professionals in 2023, a precedent for selling tenant-service subscriptions through agencies. — [MySweetImmo](https://www.mysweetimmo.com/2023/04/11/pros-de-limmo-topizy-service-durgence-de-depannage-par-abonnement-sadresse-desormais-egalement-a-vous)
- Agency guides note that the insurance question arises as soon as humidity is found, under the IRSI convention for water-damage claims. — [Manda moisissure](https://www.manda.fr/ressources/articles/mon-locataire-se-plaint-des-moisissures-que-faire); [Manda IRSI](https://www.manda.fr/ressources/articles/convention-irsi-guide-complet-du-dispositif-et-enjeux)

### Inferences
- **[Estimate]** An agency managing 1,000 units at about €800/month average rent and 7% fees earns about €670k/year, or about €56 per unit per month. A €1–€3 per unit per month tool is plausible only if it cuts complaint-handling time or can be resold to the landlord as an option, the way GLI is resold.
- **[Estimate]** Large networks (Foncia, Nexity, Citya) buy centrally and through their software vendors (Septeo and others). Independent agencies buy through their software marketplace. An integration with the dominant ADB software is likely a prerequisite.
- Agencies sit at the junction of tenant complaints, insurer claims (IRSI) and landlord decisions, so data that triages "condensation/behaviour vs leak/building fault" has clear workflow value. I found no direct evidence of willingness to pay for it.

### Gaps
- I found no published France-specific case of an agency deploying T/H sensors.
- I found no data on complaint volumes per 1,000 managed units.
- I found no figures on Foncia, Nexity or Citya innovation procurement.

## Bailleurs sociaux (HLM)

### Takeaway
Social landlords have the clearest concentrated pain: damp is among tenants' top grievances, and courts are issuing orders with penalties. They also have budget, about €3.5bn/year of maintenance nationally, and procurement routes that allow fast pilots: no-tender purchases up to €60k HT for services, and innovative purchases up to €100k, reportedly raised to €140k HT in 2026. But I found no large French humidity-sensor deployment, only pilots and research. GDPR (CNIL) constraints apply.

### Cited Findings
- The HLM sector spent €3.5bn on maintenance in 2022, about 16% of the €22bn in rents billed, plus €15.8bn of investment. — [USH chiffres clés 2024](https://encommun.montpellier.fr/sites/default/files/articles/2024-09/ush_chiffres_cles_nationaux-2024-09.pdf); [USH chiffres clés 2023](https://www.union-habitat.org/sites/default/files/articles/pdf/2023-08/chiffres_cles_du_logement_social_-_edition_nationale_2023.pdf)
- OPH barometer 2023: €721m of routine maintenance (entretien courant), about €339 per dwelling per year (scope not verified). — [FOPH document](https://www.foph.fr/media/0c0773a4-60f4-4d87-89ce-af600665c1cd/download)
- The USH reported "record" levies on HLM organisations in PLF 2026 and an unprecedented state disengagement, so budgets are under pressure. — [USH press release Oct 2025](https://www.union-habitat.org/sites/default/files/communiques/documents/2025-10/ush_cp_plf_2026_lush_denonce_un_niveau_de_prelevements_record_pour_les_organismes_hlm_et_un_desengagement_inedit_de_letat_2025.10.15.pdf)
- A CLCV survey (Sept 2025) across about 250 social landlords where it represents tenants found many breaches of decency obligations, including humidity and pests. — [CLCV/INC press release 2025](https://www.inc-conso.fr/sites/default/files/pdf/cp-clcv-enquete-hlm-2025.pdf); [CLCV enquête](https://www.clcv.org/storage/app/media/enquete-etat-des-lieuxparc-social.pdf)
- Procurement thresholds:
  - Since 1 Apr 2026, supplies and services contracts below €60k HT can be awarded without advertising or competition (up from €40k), under decree 2025-1386. Works stay at €100k HT. Splitting a need to stay under thresholds is prohibited. — [Landot avocats](https://blog.landot-avocats.net/2026/04/01/marches-publics-relevement-du-seuil-de-dispense-de-procedure-a-60-000-e-des-aujourdhui/); [Weka](https://www.weka.fr/actualite/?p=211682)
  - Innovative purchases: the no-competition threshold was €100k HT. A search summary reported that a law of 26 May 2026 raised it to €140k HT from 1 Jul 2026; this is single-sourced and should be verified in the Journal officiel. The buyer must still justify why the purchase counts as innovative. — [Banque des Territoires on innovative procurement](https://www.banquedesterritoires.fr/comment-qualifier-un-marche-public-innovant); [Guide achat public innovant](https://www.bibliotheque-initiatives.fonction-publique.gouv.fr/files/2019-06/guide-pratique-achat-public-innovant.pdf)
  - Note: OPHs are public buyers. ESH (private-law HLM companies) are generally also adjudicating entities under the Code de la commande publique. I did not verify this in this session.
- Existing French pilots or adjacent projects:
  - RENOPTIM research project, with a 2023 T/H sensor campaign aimed at building a decision tool for social landlords on summer comfort. — [ProReno RENOPTIM report](https://proreno.fr/storage/media/shares/pdf/50033/RENOPTIM_Rapport_RestitutionResultatsCampagneExperimentale.pdf)
  - Habitat du Nord and Intent: 5 sensors per flat (temperature, hygrometry, water, electricity, gas) in a 38-unit building, then water meters across 3,000 units. — [Le Monde Informatique](https://www.lemondeinformatique.fr/actualites/lireamp-des-capteurs-pour-surveiller-les-hlm-d-habitat-du-nord-61117.html)
  - Synox: an IoT energy-management case study with a social landlord. — [Synox](https://www.synox.io/nos-realisations-iot/retours-experience-clients/pilotage-energetique-intelligent-retour-experience-bailleur-social/)
  - Marseille: sensors in common areas detecting leaks and air pollution. — [Made in Marseille](https://madeinmarseille.net/?p=47711)
  - Feelbat (wall-moisture sensor that distinguishes ventilation-driven damp from external ingress) raised €1.5m and had sold more than 3,000 sensors since late 2021. — [JDN](https://www.journaldunet.com/iot/1530483-feelbat-leve-1-5-million-d-euros-pour-detecter-l-humidite-dans-les-murs)
  - An accelerator project linking fuel poverty and mould, with a CHU diagnostic phase. — [RAPPEL/precarite-energie Jan 2026](https://www.precarite-energie.org/wp-content/uploads/2026/02/2026-01-30-rdv-solutions-rappel-1-vf-1.pdf)
- Innovation ecosystem: Semaine de l'innovation Hlm ran 6–14 June 2026. A Banque des Territoires and aquagir study on water in social housing was published with Maddyness. — [Maddyness Jun 2026](https://www.maddyness.com/2026/06/05/logement-social-comment-linnovation-repond-au-defi-de-leau/)
- Bouygues Construction's Wizom connected-housing platform targets new-build and rehab, social housing included. — [Wizom brochure](https://www.bouygues-construction.com/sites/default/files/plaquette_wizom-offre_habitat_connecte.pdf)
- CNIL guidance (logement social, fiche 13, Nov 2025) covers connected objects installed by social landlords. It distinguishes data that stays inside the dwelling from data sent out, and cites heating, shutters and probes. — [CNIL fiche 13](https://www.cnil.fr/sites/default/files/2025-11/logement_social-fiche13.pdf) (I could not fetch the full text; read it before any pilot)

### Inferences
- **[Estimate]** Fastest route in: a paid pilot of 100–300 dwellings, priced under €60k HT so it needs no procedure, or under the innovative-purchase threshold. At €3–€5 per dwelling per month software plus about €30 per sensor, 300 dwellings over 2 years cost about €20–€45k, comfortably below €60k.
- **[Estimate]** Sales cycle: pilot decisions likely take 6–12 months. Scaling to a full fleet (thousands of units) would usually need a formal tender or a call-off through a purchasing centre, so 12–24 months more. This is an inference from the thresholds and from UK experience; I found no French source measuring HLM sales cycles.
- **[Estimate]** At €339 per dwelling per year of routine maintenance for OPHs, a €36–€60 per dwelling per year service would take 10–18% of that line. It would need to be justified by avoided litigation, repairs and turnover (vacance) costs, or funded from the investment or innovation budget.
- The CNIL constraints (tenant information, data minimisation, preferring data that stays local) favour a software-only, aggregate-alerting design with no occupancy inference.

### Gaps
- I found no UGAP catalogue reference for humidity sensors or SaaS for housing; searches returned nothing specific.
- I found no named French HLM with a fleet-wide humidity-sensor rollout.
- I could not identify a USH programme by the name "Hacklab". The USH innovation events found were the Semaine de l'innovation and the Banque des Territoires studies.
- I found no data on HLM IoT budgets.

## Assureurs (PNO, MRH, GLI)

### Takeaway
Water damage is the most frequent home claim in France (average about €1,263 in 2025). French insurers do offer discounts for connected devices (MAIF/GMF with Netatmo/Somfy, Allianz with Homiris), but I found no confirmed French insurer programme that gives out leak or humidity sensors the way UK insurers do with LeakBot. Insurers are a credible channel or payer only for water and leak detection, not for slow condensation and mould, which is usually excluded or treated as maintenance.

### Cited Findings
- 2025 (France Assureurs data via comparison sites): average water-damage claim €1,263 (up 1.8% from €1,241 in 2024); frequency 35.6 per 1,000 contracts (down from 42.1); water damage is 39% of home claims by number and 25.9% of indemnities paid. Total home claims: 4.2m claims and €7.9bn paid; average home claim €1,901. — [JeChange](https://www.jechange.fr/assurance/habitation/news/degat-des-eaux-toutes-les-19-secondes-1-6-million-sinistres-2025); [Meilleurtaux](https://www.meilleurtaux.com/comparateur-assurance/assurance-habitation/actualites/2026-septembre/assurance-habitation-primes-et-sinistres-bilan-2025.html); [JeChange 4.2m](https://www.jechange.fr/assurance/habitation/news/assurance-habitation-un-logement-sur-11-sinistre-2025-4-2-millions)
- Covéa (MMA/MAAF/GMF) confirms water damage is the first cause of home claims, and its guide recommends leak detectors without offering them. — [Covéa observatoire](https://www.covea.com/sites/default/files/2024-04/CP_observatoire_de_la_securite_des_foyers_degat_des_eaux.pdf)
- Reported connected-home discounts (secondary source, June 2026): MAIF and GMF up to 12% with Netatmo or Somfy, especially for smoke and leak detectors; Allianz up to 15% via its Homiris (remote monitoring) partnership. Other sources cite Groupama at 8%, unverified. These figures conflict across sources and need checking with each insurer. — [L'assurance en mouvement](https://www.lassuranceenmouvement.com/2026/06/18/maison-connectee-payer-moins-en-risquant-moins); [Assurpascher](https://www.assurpascher.fr/assurance-habitation-objets-connectes/)
- LeakBot (HomeServe Labs) business model: insurers give the device free and pay about $5/month per house. LeakBot claims a 60% cut in water claims (vendor claim). Its UK partners include Hiscox, Direct Line, Aviva, RSA, L&G and Covéa Insurance UK (HNW book); also Topdanmark (Denmark) and MAPFRE (Ireland). — [LeakBot ROI](https://leakbot.io/for-insurers/roi-claims-reduction/); [Covéa Insurance UK](https://www.coveainsurance.co.uk/brokers/broker-news/covea-insurance-extend-leakbot-as-part-of-core-proposition-for-hnw-portfolio/); [FF News MAPFRE](https://ffnews.com/newsarticle/leakbot-continues-global-expansion-with-mapfre-assistance-partnership-in-ireland/)
- France: the only LeakBot link found was a LeakBot speaker at a Matmut prevention seminar in Rouen, an exploratory signal rather than a contract. — [LSE forum citing LinkedIn](https://www.lse.co.uk/profiles/avctipmatters/?page=23) (weak source)
- Luko (now Allianz Direct) says most contracts cover professional leak search up to a few hundred or thousand euros. — [Luko](https://fr.luko.eu/conseils/guide/que-faire-en-cas-de-surconsommation-deau)
- GLI costs 2.5–5% of annual rent, with indemnity caps of €70k–€96k. GLI providers bear damage to the property (dégradations locatives) in many contracts. — [Reassurez-moi](https://reassurez-moi.fr/guide/assurance-loyer-impaye/cout)

### Inferences
- **[Estimate]** The insurer value case: at about €1,263 per claim and 35.6 claims per 1,000 contracts, expected water-damage cost is about €45 per contract per year. Even a 30% reduction is worth only about €13.50 per contract per year, which supports at most about €1/month per insured home. That matches LeakBot's roughly $5/month only for high-value homes or multi-claim segments.
- Insurers are therefore a late or secondary channel. The most plausible entry points are PNO or GLI insurers selling to landlords (e.g., a "dégradations / humidity evidence" add-on) and white-label prevention for agencies, not mass MRH (multi-risk home insurance).
- **[Estimate]** Mould from condensation is usually not an insured peril (it is treated as maintenance or ventilation, not sudden damage). A humidity-only product mainly helps insurers through early leak detection and claim triage under IRSI. I did not verify contract exclusions in this session.

### Gaps
- I found no confirmed French insurer sensor give-away programme, from AXA, MAIF, Matmut, Groupama, Leocare, Hiscox France or others.
- I found no specific PNO premium data.
- I found no French insurtech and IoT partnership for humidity specifically.

## Syndics de copropriété

### Takeaway
Syndics manage common parts, not private dwellings. Their fees are about €190–€200 per lot per year, they are a concentrated market, and they are a weak fit for in-dwelling humidity monitoring, except for leak and dégât des eaux triage across lots, which IRSI makes partly a syndic workflow.

### Cited Findings
- About 740,000 copropriétés are on the ANAH-run register. — [INC](https://www.inc-conso.fr/content/le-registre-national-dimmatriculation-des-syndicats-de-coproprietaires)
- 5,088 professionals hold the "S" card dedicated to syndic activity (CCI France figure via search). — [Actu-Juridique](https://www.actu-juridique.fr/professions/les-mutations-des-syndics-professionnels-de-copropriete/)
- Average syndic fees are about €193 per lot (Dalloz survey, Nov 2025). Syndicompare publishes median fees on data.gouv. — [Dalloz actualité](https://www.dalloz-actualite.fr/document/enquete-3-nov-2025); [data.gouv Syndicompare](https://www.data.gouv.fr/organizations/syndicompare)

### Inferences
- **[Estimate]** Syndic margins (about €16 per lot per month in total fees) leave little room for a per-lot monitoring charge. Any spend would need a vote of the copropriété general assembly (AG), adding 6–12 months.
- Syndics are a low priority for a first segment.

### Gaps
- I found no evidence of syndics buying in-dwelling sensors in France.

## Tenants (B2C)

### Takeaway
Tenants have the problem and the legal incentive: proving the landlord's indecency, cutting the rent, getting damages. But the B2C market is commoditised: cheap hygrometers are sold at Fnac, LDLC and similar retailers, and ADEME publishes consumer advice. Willingness to pay for software is likely very low.

### Cited Findings
- Consumer indoor-air and humidity devices are sold widely at mainstream retail. ADEME gives consumer guidance on micro-sensors. — [LDLC](https://www.ldlc.com/objets-connectes/maison/traitement-de-l-air/cint7770/); [ADEME](https://agirpourlatransition.ademe.fr/particuliers/maison/sante/micro-capteurs-savoir-si-air-pollue)
- Tenants already have legal routes to force landlords to act, cut the rent and claim compensation, and law firms market these actively. — [Kohen Avocats](https://kohenavocats.fr/2026/09/19/moisissures-location-bailleur-travaux-indemnisation-paris-2026/)
- CAF publishes tenant guidance on spotting and reacting to wall damp. — [CAF](https://caf.fr/allocataires/vies-de-famille/articles/reperer-et-reagir-en-cas-d-humidite-des-murs)
- UFC-Que Choisir warns about the cost and complexity of non-interoperable connected objects. — [Que Choisir](https://www.quechoisir.org/action-ufc-que-choisir-efficacite-energetique-du-logement-vigilance-sur-les-objets-connectes-n43876/)

### Inferences
- **[Estimate]** A B2C "evidence report for disputes" (one-off €20–€50, or bundled with a tenant legal-protection insurer or a tenant association such as CLCV or CNL) is more realistic than a subscription.
- Positioning as a tenant-evidence tool may antagonise landlord and agency channels. B2C is better treated as a lead-generation or data-acquisition side channel than as the first segment.

### Gaps
- I found no French data on tenant willingness to pay for monitoring.
- I found no study of legal-protection (protection juridique) insurer interest.

## Comparable benchmarks (UK social landlords, Minut, other vendors)

### Takeaway
UK benchmarks put landlord damp monitoring at about £99 per home for Switchee hardware and platform, £118–£142 for an Aico Ei1020 sensor, plus a gateway, and £16–£19 per property per month for some vendor subscriptions. Big UK buyers spend millions (L&Q £1.2m in 2024), driven by Awaab's Law, which has applied since 27 Oct 2025. Minut prices per unit per year with separately sold hardware (reports of about €199 hardware and about €10/month; unverified).

### Cited Findings
- Switchee's pricing page shows "from £99 per home" for its device and platform. A Flagship Housing software-portal contract was £205,419.60 including VAT over 3 years from April 2025. Dudley MBC's contract covered 5,000 units over 5 years (no value found). — [Switchee pricing](https://switchee.com/pricing/); [Contracts Finder Flagship](https://www.contractsfinder.service.gov.uk/Notice/ad3583c4-25d1-4e42-bd91-da2e042a4649) (page not fetched; snippet only)
- Aico HomeLINK Ei1020 T/H sensor: £141.83 including VAT (£118.19 excluding VAT) retail at Travis Perkins. The Ei1025 (with CO2) is listed at about £341.68, an ambiguous snippet. A Ei1000G gateway is required. Selwood Housing piloted 100 homes; whg planned 200 in 2023/24. — [Travis Perkins](https://www.travisperkins.co.uk/alarms/aico-homelink-ei1020-temperature-and-humidity-monitoring-unit/p/862621); [Aico Selwood case](https://www.aico.co.uk/wp-content/uploads/2024/01/Selwood-Housing-Case-Study-2.pdf); [Aico whg](https://www.aico.co.uk/wp-content/uploads/2023/08/whg-Walsall-Housing-Group-GB.pdf)
- L&Q spent £1.2m on mould-detecting sensors in summer 2024 (Inside Housing procurement analysis). — [Inside Housing](https://www.insidehousing.co.uk/insight/what-does-procurement-data-tell-us-about-the-lead-up-to-awaabs-law-95854)
- Vendor price points: Vericon £16.40 per property per month on a minimum 5-year term; Maple Diagnostics kit from £19/month or £349 per case. — [Vericon](https://vericonsystems.com/case_studies/damp-mould-cost-analysis/); [Maple Diagnostics](https://maple-diagnostics.com/)
- Awaab's Law has applied to social landlords since 27 Oct 2025 (damp and mould plus emergency hazards); phase 2 widens it from 30 Nov 2026. The government impact assessment puts average remediation of Category 1 damp and mould at £985 per dwelling. — [Procurement for Housing](https://www.procurementforhousing.co.uk/article/awaabs-law-your-complete-guide-to-the-new-social-housing-regulations/); [Impact Assessment](https://assets.publishing.service.gov.uk/media/685b9240454906840a44d654/Awaab_s_Law_Final_Stage_Impact_Assessment.pdf); [HQN/ALMO Dec 2025](https://www.almos.org.uk/wp-content/uploads/2025/12/FINAL_HQN-research-Awaabs-Law-December-2025.pdf)
- Minut prices plans (Starter, Standard, Pro) per rental unit per year, with custom enterprise pricing for 20 or more units, and sells the sensor as a one-off. Third-party figures (about €199 sensor, about €9.90–€9.99/month; GetApp lists $10/month Standard) are inconsistent and unverified. — [Minut support](https://support.minut.com/en/articles/14686401-how-to-choose-a-minut-plan); [Subger](https://subger.com/en/service/minut); [GetApp](https://www.getapp.com/all-software/a/minut/)
- Minut publishes French-language content on mould risk in long-term rentals. In its data on more than 10,000 units, rentals at "significant" mould risk rose from 5.6% in September to 8.94% in Q4 2024 (mostly non-French stock). — [Minut FR blog](https://www.minut.com/fr/blog/mold-risk-guide)

### Inferences
- **[Estimate]** Price anchors for a software-only offer: UK vendor subscriptions run about £16–£19 per property per month for managed damp services, while Minut-style unit pricing runs about €10/month. A software layer on cheap third-party sensors could undercut these at €2–€5 per unit per month while keeping a margin, since the startup pays no hardware cost.
- The UK shows the catalyst (Awaab's Law) drove volume. Absent an equivalent, French social landlords may move slowly. The pitch should lean on litigation and astreinte risk, CLCV pressure, and post-retrofit condensation.

### Gaps
- I found no verified per-home contract price for Switchee or Aico in a UK tender (snippets only).
- I could not read Minut's official price grid because of the network block.

## Synthesis for segment choice (inferences only)
- **[Estimate] Ranking for a first French segment:**
  1. **Bailleurs sociaux, via sub-€60k pilots.** Concentrated pain (CLCV, court orders), budget, and a fast-pilot procurement route; a longer scale-up; CNIL compliance required.
  2. **Agences and administrateurs de biens, via software-suite integration or resale to landlords as an option, the way GLI is sold.**
  3. **Private landlords, via landlord software partners (BailFacile, Rentila, Qalimo).** High volume but low WTP and high customer-acquisition cost.
  4. **Insurers (GLI/PNO), as a later channel.** The economics only work for leak detection.
  5. **Syndics and tenants: deprioritise.**
- Verify before relying on them: the €140k innovative-purchase threshold, insurer discount percentages, and all UK and Minut prices taken from snippets.
