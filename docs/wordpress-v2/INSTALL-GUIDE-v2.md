# Calculator Salariu Net — installation guide v2

Revision based on the 26 November 2026 WordPress export and the two analysis reports.
**Delivery is a design preview plus a staged installation package, not a WordPress replacement.**

## 0. Backup first — do not skip

1. Bilal creates a Pantheon **Dev backup of database and files** and records its timestamp. Confirm a restore is possible before changing anything.
2. Copy the **entire current Additional CSS**, not a historical character count. Screenshot/export the actual current Kadence palettes, typography, header/footer rows, menu locations, page IDs, archive settings and search settings.
3. Save the current menu tree with labels, destinations, taxonomy objects and theme locations. Export current Customizer settings if your installation provides that feature.
4. Record the current plugin versions and verify Rank Math, staging noindex, hreflang and GTranslate settings. Do not change them.
5. Use staging only. This package does not deploy, publish drafts, install plugins or alter calculator scripts.

Keep these existing hide rules wherever they currently live:

```css
#langEn, #langRo { display: none !important; }
#btnLang { display: none !important; }
#btnEN, #btnRO { display: none !important; }
```

If v1 CSS was installed, remove **only the identified v1 redesign block** after backing it up, then append v2. Do not run v1 and v2 together: v1 has unsafe broad content and reduced-motion selectors. Do not erase unrelated current CSS.

## 1. Typography and palette — same approved design, not a restart

Appearance → Customize → General → Typography:

| Setting | Value |
|---|---|
| Base | Source Sans 3, 400, 17px, line height 1.65–1.75 |
| Headings | Schibsted Grotesk, 700; H1 800 |
| Romanian subset | Latin Extended |
| Mobile body | 16px |
| Letter spacing | 0 |

Appearance → Customize → General → Colors → Global Palette:

| Slot | Role | v2 value |
|---|---|---|
| 1 | Evergreen action | #0B5D4E |
| 2 | Evergreen hover | #08473C |
| 3 | Strong text | #14201C |
| 4 | Body text | #2B3A35 |
| 5 | Muted text | #5A6B65 |
| 6 | Subtle text | #7A8A84 |
| 7 | Borders | #DFE5E1 |
| 8 | Paper | #FAFAF6 |
| 9 | Surface | #FFFFFF |

Amber #E8A317 is the active underline/accent. Preserve calculator palettes/status colours and slots 11–15. Net green, CAS blue, CASS light green and income-tax orange retain their meanings. Do not use status red for an active company.

## 2. Navigation package — settings, not CSS-created links

The new four-item header supersedes v1's “keep original order” instruction:

| Position | Item | Destination |
|---|---|---|
| 1 | Calculator Salariu Net | `/` |
| 2 | Calculator TVA | `/calculator-tva/` |
| 3 | Verificare TVA | `/verificare-tva/` |
| 4 | Toate calculatoarele | A disclosure containing the other 11 tools |

Select the existing WordPress page objects for the three published tools. Do not change their URLs, titles or page status. Move Blog, Salariu Minim and Codul Fiscal out of the header into the footer/in-page discovery menus.

### The eleven draft entries

Dividende; Concediu Odihnă; Ore Suplimentare; PFA; Șomaj Tehnic; Diurnă; Creștere Copil; Pensie; Șomaj; Vechime; Drepturi de Autor.

They are clickable **only in the Lovable design preview** and marked “În curând · previzualizare”. A draft slug is not a working public WordPress URL. Do not put public links to draft pretty URLs into a live menu, do not publish drafts to make links work, and do not create fake `#` links pretending to open tools.

For a logged-in design review, use WordPress's existing draft-preview links. Before enabling this dropdown publicly, Bilal must choose a non-link coming-soon menu treatment or authorise a genuine coming-soon destination. That requires presentation/menu markup, which this CSS-only package deliberately does not inject. The 11 tools remain drafts.

### Header builder

- Main row: logo/title at the start; primary navigation; search; GTranslate at the end.
- Desktop uses a single line at 1024px and above. Start with 14px menu text, 8px side spacing, compact logo, 1600px maximum shell width and a 120–240px search field.
- Hide the long site-title text at intermediate desktop widths if needed through the available Kadence branding controls; keep the accessible brand/logo link. Do not squeeze labels until they wrap or clip.
- Phone/tablet: use Kadence's mobile header and drawer below 1024px. Search can occupy a separate full-width row, as in the preview. If the installed Kadence version has a different breakpoint control, set the supported breakpoint and recheck 1024px; do not fake a CSS-hidden menu without a working replacement.
- Menu disclosure must open on click/tap and keyboard, close on Escape/outside click/navigation and stay within the viewport. Use the theme's supported navigation behaviour. v2 CSS does not implement JavaScript or force dropdowns open on hover.
- The preview expands its menu beneath the header, so it does not cover page text. WordPress's exact dropdown/drawer behaviour is a staging verification item. If Kadence does not provide the required controlled-close behaviour, a small approved **theme presentation** enhancement is needed; do not edit calculator code for it.

### Search

- Configure the existing Kadence/WordPress search control, with a visible or accessible “Caută calculatoare și ghiduri” label and a minimum 44px field/action height.
- Standard WordPress search may search both published pages and posts, including legal pages. If the installed search system supports inclusion filters, include calculator page objects plus guides and exclude unrelated/legal items without changing source content. An exact 14-tool + 39-guide catalogue search requires presentation/search configuration beyond CSS.
- **Drafts must not appear in public search.** The preview intentionally searches all 53 calculators/guides for design coverage. Public WordPress cannot honestly match those 53 results while 48 of them remain unpublished.
- Verify diacritic queries, no-results state, Enter submission, result destinations and keyboard navigation on staging. Do not claim the preview's local search proves WordPress search works.

### Language

Keep the real GTranslate widget, not newly implemented translation. The Lovable RO/EN display is explicitly labelled **GTranslate · preview** and is not clickable. The real WordPress widget remains functional and does not need this mockup label. Preserve its settings and the hide rules above.

## 3. Footer and archive destinations

Create/configure the footer navigation from existing WordPress objects:

| Item | Destination |
|---|---|
| Blog | `/blog/` |
| Salariu Minim | `/salariu-minim-pe-economie/` |
| Codul Fiscal | `/codul-fiscal/` |
| Despre noi | `/despre/` |
| Contact | `/contact/` |
| Politica de confidențialitate | `/politica-de-confidentialitate-2/` |
| Termeni și condiții | `/termeni-si-conditii/` |

Select the **existing Salariu and TVA category objects** for category menu links. WXR confirms their slugs, not the category-base setting. Do not hardcode `/category/` or the preview's `/categorie/` URLs without checking the actual WordPress permalink settings. Do not change permalink settings to match the preview.

Use Kadence's current-menu-item class for the exact active amber underline. Do not apply the same underline to current-menu-ancestor, and never mark Codul Fiscal active on Blog or Salariu Minim. Avoid duplicate links with different labels to `/blog/`.

Footer: deep evergreen background, three columns, automatic current-year copyright. Save existing footer text and content; no fabricated review credentials, ratings or legal statements.

## 4. Guide and category templates — content stays unchanged

All 39 guide bodies are supplied by the export. Do not import duplicate posts or overwrite their H1s, Rank Math metadata, stored text, dates, categories or status.

- Shared post layout: readable 72-character content measure, full source sections, original FAQs, author from the saved user, publication and modification dates formatted `DD.MM.YYYY`, contents list and related reading.
- The preview displays the recorded author **bilal**, not an invented editorial team. Modification date is not a claim of legal review.
- Select existing archive/blog query settings and use real category navigation. Do not add decorative filter pills that do nothing. Preview pills actually filter; WordPress can use ordinary category links without adding a filter engine.
- Preserve Codul Fiscal in **both** Salariu and TVA. Counts in the private preview are 24 and 16; 40 assignments across 39 guides. Public archive counts are different because drafts stay hidden.
- Keep full introductory paragraphs on cards. WXR has no saved custom excerpts. CSS removes clamping but cannot replace an already server-truncated excerpt. Use the existing theme/query excerpt display settings only if they preserve complete paragraphs. Do not populate or rewrite WordPress excerpt fields under this design-only brief.
- If exact complete-paragraph cards require a render-time theme filter, Bilal must approve that separately; do not claim CSS repaired server-generated truncation.
- A TOC must point to existing heading IDs. CSS can style `.csn-toc` but cannot create heading anchors/contents links. Use an already installed supported presentation facility; adding a plugin or changing heading markup requires separate approval.
- Related articles use the existing post/taxonomy objects. Do not fabricate articles to fill space. FAQ uses existing `<details>` content and remains keyboard operable.
- Information pages are short real pages from the export, not expanded invented legal policies. CSS targets their IDs 152–155 explicitly. Verify IDs after any migration before installing.

## 5. Calculators — protected boundary

The preview now shows all 14 calculator layouts, source labels/sections and fixed historical examples, with readonly fields and disabled real-calculation actions. A verification preview action reports that no ANAF request was made. This does not change real calculator functionality.

**Do not copy preview mockup restrictions into WordPress.** Real calculator fields, calculations, sharing, download, BNR and ANAF must remain functional.

These preview corrections require a live staging check rather than a CSS lie:

1. Active company example is green and says “Firmă activă — nu este inactivă”. If the live calculator still shows red with “Nu este inactivă”, have Bilal approve a separate presentation correction. Never hide status text and inject a replacement with CSS.
2. Preview date is `26.11.2026`; native real date controls can format according to browser locale. Changing the real control's visible representation may require calculator presentation code. Do not change request dates to fix appearance.
3. Both verification preview modes have a visible Verifică action. If the real batch mode lacks one, that is calculator presentation work needing approval; CSS cannot create a genuine ANAF action.
4. TVA preview is locked to the documented 21% example, 1.000 → 210 → 1.210. Real TVA rate changes must continue calculating normally. Never freeze the real tool or display its 21% result under another rate.
5. Calculator source style leakage remains: `:root`, universal selectors and page-level font/background rules override the shell. v2 avoids targeting calculator internals; proper correction requires separately approved scoping of each calculator's own CSS.
6. Stored source text can differ from render-time plugin fixes. Preserve salary-live-data.php, salary-tool-fixes.php and fix-script-entities.php. Do not hand-edit the generated tool-fixes plugin or execute copied calculator JavaScript in the preview.

## 6. Install CSS v2 on staging

Append `csn-redesign.css` after existing Additional CSS, replacing only the backed-up v1 block if present. Use wp-admin's normal save action on staging when authorised. No action was taken on WordPress by this delivery.

The sheet uses `--csn-` tokens; no universal, body, generic page-content or calculator-internal selectors. Root is used only to declare prefixed tokens. Guide rules apply to `.single-post`; legal rules use the four explicit page IDs. Search/menu/TOC classes require the configuration above.

## 7. Acceptance checks before any live release

Test at **360, 390, 768, 1024, 1440 and 1920px**. Do not infer one width from another.

- [ ] Header single-line on desktop; mobile drawer usable, no clipping/overlap.
- [ ] Tap, keyboard, Escape, outside click and navigation close the dropdown/drawer.
- [ ] Footer's four information destinations and Fiscal Code are distinct and correct.
- [ ] Exact active underline on Blog and Salariu Minim, not Codul Fiscal.
- [ ] Real category objects open their actual archives.
- [ ] Public search works without exposing drafts; empty-results state and diacritics checked.
- [ ] Complete card paragraphs, article headings, TOC anchors, original FAQ and related links.
- [ ] Tables scroll internally, not the entire phone page.
- [ ] Real calculator inputs/actions remain functional after CSS installation.
- [ ] Salary 5.000 → 2.981; employer 5.113, same as pre-install.
- [ ] TVA 1.000 at 21% → 210 → 1.210; another selected rate actually recalculates.
- [ ] ANAF single and 1–20 CUI batch checks work; date and status meanings correct.
- [ ] BNR retrieval/cache still works; ANAF cache/throttle unchanged.
- [ ] GTranslate RO/EN works; old local language buttons remain hidden.
- [ ] All eleven draft tools and thirty-seven draft guides remain unpublished.
- [ ] Rank Math values, staging noindex and hreflang unchanged.

The accompanying audit records **preview** tests, not these WordPress checks.

## 8. Undo

Remove only the appended v2 block and restore the exact backed-up Additional CSS. Restore the recorded palettes, fonts, menus, search and header/footer settings — not guessed historic defaults. If settings cannot be restored reliably, restore the verified Pantheon backup. Recheck calculator functions, GTranslate and SEO after undo. Do not delete page bodies, draft content or custom plugins.
