# Calculator Salariu Net — revision audit v2

## Delivered

Updated Lovable design preview plus `csn-redesign.css`, `INSTALL-GUIDE-v2.md` and this audit in the v2 ZIP. No WordPress/Pantheon changes, no transfer-repository push, no publishing/deployment and no calculator or custom-plugin modification.

### Source and inventory

Built from the two previously delivered analyses, the complete revision brief and `calculatorsalariunet.WordPress.2026-11-26.xml`. Repository findings remain those of the earlier review at commit `11f875ad`; this implementation did not claim a new repository/staging audit. The public staging site was blocked in the earlier analyses, so current rendered WordPress output is not verified.

| Type | Published in export | Draft | Preview coverage |
|---|---:|---:|---:|
| Calculators | 3 | 11 | 14 |
| Guides | 2 | 37 | 39 |
| Information/legal | 4 | 0 | 4 |
| Total content | 9 | 48 | **57** |

Blog and two local category archive routes are additional discovery views: **60 preview destinations**. Draft destinations use stored slugs only inside the preview; they are not assertions that those pretty URLs work publicly in WordPress.

Source extraction produces inert structured text, links, tables, headings, FAQs, readonly field labels/defaults and metadata. It strips scripts/styles and does not run calculator JavaScript. Each item gets an explicit route and source-derived head metadata. No images or new editorial/legal copy were invented. Calculator-source wording describes the real WordPress tools; the prominent preview badge separates that from the non-calculating mockups.

### What changed and what the package does

| Finding | Preview correction | WordPress v2 treatment |
|---|---|---|
| Six crowded header links | Four primary items, search, language stand-in | Exact menu/header settings, compact CSS; native theme behaviour must be checked |
| Wrong Fiscal Code destination | `/codul-fiscal` route and links | Select existing published post; menu instructions |
| Blog category destinations | Distinct local Salariu/TVA archives | Select existing category objects; live category base still unverified |
| Footer points everything to About | Four separate real-source pages | Exact four object destinations documented |
| Active collision | Exact active links; amber underline | Style current-menu-item, not menu ancestors |
| Fake language control | Non-clickable labelled GTranslate preview | Keep actual GTranslate and all legacy hide rules |
| Dead filter pills | Real filtering, 24 Salariu/16 TVA assignments | Existing taxonomy navigation; no fake filter buttons |
| Dropdown close/overlap | Click, Escape, outside-click and route close; in-flow panel | Native Kadence setting/check; extra behaviour needs approved theme presentation work if absent |
| Draft tools dead text / empty grid cell | All 14 clickable; 11 clearly marked coming soon; balanced two-column grid | Draft status preserved; public dropdown treatment needs Bilal's decision, not broken draft links |
| Wrong red inactive wording | Green active-company example with correct meaning | Do not rewrite legal/status meaning through CSS; verify actual live output |
| US date | Visible fixed `26.11.2026` | Native browser-date representation needs live presentation check |
| Missing batch action | Visible preview Verifică in both modes, honest no-request feedback | Genuine missing ANAF action cannot be created by CSS |
| TVA rate/result mismatch | Non-calculating fixed 21% example; other mockup rate controls disabled | Real calculator remains dynamic; no logic changes |
| Sparse calculators/guide | Source sections, how-to, examples, FAQs, contents, related links | Scoped guide styling plus explicit setup boundaries |
| Card excerpts cut mid-sentence | Complete existing introductory paragraphs | CSS removes clamping; server truncation needs supported template configuration or separate approval |
| Editable inputs with unchanged results | Readonly/disabled real-tool controls; fixed-scenario labels | Preview restriction is never installed in real calculators |
| Published Lovable badge | Hide setting successfully enabled without publishing | Platform setting, not WordPress CSS |
| v1 unsafe scope claims | No universal/body rules; legal selectors are explicit IDs | Replace only identified v1 block; preserve all other current CSS |
| v1 guessed backups/undo | Restore actual saved state, not historical defaults | Full backup-first and measured rollback guide |

The package is honest about parity: CSS can style what WordPress already renders; it cannot create links, search engines, real batch actions, heading anchors or complete server excerpts. Instructions cover configurable changes. Calculator-code changes and exposure of unpublished content remain out of scope rather than being disguised as “CSS fixes”.

## Verification performed

### Automated tests

22 tests passed across the existing routing test and the new inventory/reference test file: 57 items, 14 tools, 39 guides, draft counts, four primary links, eleven dropdown entries, four distinct information URLs, both Fiscal Code category assignments, category counts, diacritic-insensitive search, all destinations and nine historical fixed result anchors.

### Browser flows

Passed against the running local preview with no captured page-level JavaScript errors:

- Phone hamburger opens; Calculator TVA navigation closes it.
- TVA displays the fixed 1.210 lei reference; disabled alternatives cannot relabel it as recalculated.
- Batch verification action is visible and returns an explicit “no ANAF request” preview message.
- Blog TVA filter displays 16 guides; Salariu displays 24.
- Header search for `deducerea personala` opens the real source-backed guide and clears results after navigation.
- FAQ opens; table-of-contents anchor navigates; Contact footer link opens the distinct Contact page.
- At 1024px the primary header displays three links plus the disclosure on one line; link boxes were checked for wrapping.
- Desktop dropdown contains eleven tools; Escape closes it; choosing Pensie navigates and closes it.

### Six-width checks

Every one of the 60 preview destinations was loaded at every listed width: **360 page/width checks**. Each had one main H1 and no horizontal document overflow or captured page error. Every guide had source FAQs. Representative homepage, pension, verification, salary-minimum, Blog and Contact screenshots were inspected at each width. Phone table scrolling was checked separately.

| Width | Observed layout and result |
|---|---|
| 360 | Phone brand/menu, full-width search, single-column cards/fields, source text wraps; no page overflow |
| 390 | Phone menu flow and batch/filter/search flows passed; internal table scroll, no page overflow |
| 768 | Mobile/tablet drawer; two-column eligible fields/cards, result follows form; no page overflow |
| 1024 | Single-line compact desktop menu with search; two-column calculator and contents/article layout; no page overflow |
| 1440 | Centred constrained content and desktop menu; no clipping or horizontal document overflow |
| 1920 | Constrained reading width and balanced desktop layouts; no horizontal document overflow |

The user's additional 633×529 viewport was checked. Visual review found the old fixed bottom result overlay obscuring short-screen text; it was removed in v2, and the result link is now in normal flow. Empty contents navigation on short information pages was also removed after screenshot review. These two follow-up changes were rechecked before packaging.

Temporary screenshot storage was being cleared between tool steps, so QA images were preserved in private metadata for visual review; this affected the verification workflow, not the delivered preview or package.

## Preview limitations and remaining staging decisions

1. **Calculator CSS leak:** still requires Bilal's explicit approval to scope calculator-owned styles; v2 never changes those internals. Shell preview consistency is not proof that WordPress's calculator pages will inherit the same fonts/background.
2. **Live presentation defects:** batch button, status meaning and date representation must be checked against plugin-corrected live markup. If absent/wrong, obtain a tightly scoped approval before editing calculator presentation; no CSS-generated replacement semantics.
3. **Draft visibility:** 48 drafts stay hidden in public WordPress. Preview search/dropdown/archive coverage intentionally includes them for review. Public parity needs a safe coming-soon design decision, not publication or broken draft URLs.
4. **Category base:** local preview archives are `/categorie/salariu` and `/categorie/tva`; current WordPress category URLs remain unverified. Select taxonomy objects.
5. **Source vs runtime:** exported defaults and stored labels may differ from render-time plugin fixes or dynamic rows. Preview fields are source-reference displays, not full reconstructions of every runtime-generated subtool. Stored source sections and FAQs remain available.
6. **Historical figures:** literal examples are not newly calculated or independently fiscally validated. Pension uses the saved editorial 3.274 lei reference; unemployment's verification result is 715 lei while another preserved editorial paragraph uses 715,50 lei. Do not silently normalise either. Diurnă monthly-cap and other source warnings remain a separate fiscal review matter.
7. **Theme facilities:** exact complete-paragraph excerpts, contents anchors, inventory-constrained public search and controlled-close behaviour depend on existing Kadence/WordPress presentation facilities. The guide distinguishes settings from work requiring separate approval.
8. **Information text:** mirrored as supplied, without expanding short policies or inventing contact details/credentials.
9. **Badge:** hide setting succeeded independently; updated app code was not republished. The currently published URL still contains its previously published code until Bilal authorises publication.
10. **Still to do on staging:** actual BNR/ANAF response flows, all real calculator operations, GTranslate, theme settings, Rank Math, noindex and hreflang checks listed in the installation guide. None are represented as already verified by these preview checks.

## No-ship boundary

No live-domain/Pantheon deployment and no push to `Nangyal2580/calculator-salariunet-ro`. Local preview changes are saved in the existing Lovable project only. This ZIP contains presentation CSS and documentation, not executable calculator source, imports, secrets or a WordPress migration.

## Exact preview inventory

| Type | WordPress status | Preview destination | Stored title |
|---|---|---|---|
| calculator | publish | `/` | Calculator salariu net 2026 — brut în net și cost angajator |
| calculator | draft | `/calculator-dividende` | Calculator dividende 2026: impozit 16% și CASS |
| calculator | draft | `/calculator-concediu-odihna` | Calculator concediu de odihnă 2026: zile și bani |
| calculator | draft | `/calculator-ore-suplimentare` | Calculator ore suplimentare 2026: spor 75% și plată |
| calculator | draft | `/calculator-pfa` | Calculator PFA 2026: CAS, CASS și impozit 10% |
| calculator | draft | `/calculator-somaj-tehnic` | Calculator șomaj tehnic 2026: indemnizație 75% |
| calculator | draft | `/calculator-diurna` | Calculator diurnă 2026: plafon neimpozabil 57,50 lei |
| calculator | draft | `/calculator-crestere-copil` | Calculator creștere copil 2026: 85% din venitul net |
| calculator | draft | `/calculator-pensie` | Calculator pensie 2026: puncte și VPR |
| calculator | draft | `/calculator-vechime` | Calculator vechime în muncă 2026 |
| calculator | draft | `/calculator-somaj` | Calculator șomaj 2026: cât primești, de la 495 lei |
| calculator | draft | `/calculator-drepturi-de-autor` | Calculator drepturi de autor 2026 |
| calculator | publish | `/calculator-tva` | Calculator TVA 2026 — adaugă sau scoate TVA 21% și 11% |
| calculator | publish | `/verificare-tva` | Verificare TVA 2026: verifică 20 de CUI-uri, gratis |
| guide | draft | `/salariu-brut-vs-net` | Salariu brut vs net 2026: ce înseamnă și cum se calculează |
| guide | draft | `/deducerea-personala` | Deducere personală 2026: calcul și cine o primește |
| guide | draft | `/salariu-mediu` | Salariu mediu în România 2026: brut, net, județe, domenii |
| guide | draft | `/tichete-de-masa` | Tichete de masă 2026: valoare, impozitare și cât rămâne net |
| guide | draft | `/costul-total-pentru-angajator` | Cost total angajator 2026: cât costă, de fapt, un salariu |
| guide | draft | `/tva-la-incasare` | TVA la încasare 2026: cine aplică și cum funcționează |
| guide | draft | `/ce-este-tva` | Ce este TVA: definiție, cotele 21% și 11% în 2026 |
| guide | draft | `/tva-deductibila` | TVA deductibil: ce este, când se deduce și cum se calculează |
| guide | draft | `/decont-tva` | Decont TVA și e-TVA 2026: D300 și decontul precompletat |
| guide | draft | `/plafon-inregistrare-tva` | Plafon TVA 2026: 395.000 de lei — când devii plătitor de TVA |
| guide | draft | `/verificare-vies` | Verificare VIES 2026: cod TVA UE în 5 pași |
| guide | draft | `/fluturasul-de-salariu` | Fluturaș de salariu: cum se citește și cum verifici calculul |
| info | publish | `/despre` | Despre noi |
| info | publish | `/contact` | Contact |
| info | publish | `/politica-de-confidentialitate-2` | Politica de confidențialitate |
| info | publish | `/termeni-si-conditii` | Termeni și condiții |
| guide | draft | `/concediu-medical` | Concediu medical 2026: calcul indemnizație și procente |
| guide | draft | `/part-time` | Salariu part-time 2026: cum se calculează taxele și netul |
| guide | draft | `/sporuri-si-ore-suplimentare` | Sporuri salariale 2026: tipuri, procente și impozitare |
| guide | draft | `/zile-lucratoare` | Zile lucrătoare 2026: calendar și zile libere legale |
| guide | draft | `/taxare-inversa` | Taxare inversă TVA 2026: când se aplică și cum se declară |
| guide | draft | `/prorata-tva` | Prorata TVA 2026: calcul, provizorie și definitivă |
| guide | draft | `/tva-la-marja` | TVA la marjă 2026: calcul și condiții pentru mașini |
| guide | draft | `/pfa-srl-tva` | PFA și SRL plătitori de TVA 2026: plafon 395.000 lei |
| guide | draft | `/micro-vs-impozit-pe-profit` | Micro vs impozit pe profit 2026: care convine mai mult |
| guide | draft | `/salariu-minim-constructii` | Salariu minim în construcții 2026: 4.582 lei brut |
| guide | draft | `/salarii-bugetari` | Salarii bugetari 2026: grile, sporuri și noua lege |
| guide | draft | `/tva-intracomunitar` | TVA intracomunitar 2026: VIES, D390 și taxare inversă |
| guide | draft | `/declaratia-unica` | Declarația Unică 2026: cine depune și când |
| guide | draft | `/registru-tva` | Registru TVA 2026: cele 3 registre, cum verifici |
| guide | draft | `/firma-inactiva` | Firmă inactivă 2026: art. 92, cauze, reactivare |
| guide | draft | `/verificare-firma-anaf` | Verificare firmă ANAF 2026: 5 pași după CUI |
| guide | draft | `/reges-online` | REGES-Online 2026: registrul salariaților |
| guide | draft | `/transparenta-salariala` | Transparența salarială 2026: ce trebuie să știi |
| guide | draft | `/concediu-paternal` | Concediu paternal 2026: 10 sau 15 zile |
| guide | draft | `/pfa-vs-srl` | PFA vs SRL 2026: ce alegi și de ce |
| guide | publish | `/salariu-minim-pe-economie` | Salariu minim pe economie 2026: 4.325 lei brut, 2.699 net |
| guide | publish | `/codul-fiscal` | Codul fiscal 2026: salarii și TVA — articolele care contează |
| guide | draft | `/cheltuieli-deductibile` | Cheltuieli deductibile 2026: PFA și SRL |
| guide | draft | `/poprire-salariu` | Poprire salariu 2026: cât se poate reține |
| guide | draft | `/taxe-srl` | Taxe SRL 2026: ce plătește firma la stat |
| guide | draft | `/protectia-muncii` | Protecția muncii 2026: Legea 319/2006, pe scurt |
| guide | draft | `/licitatie-anaf` | Licitație ANAF 2026: ghid de participare |
