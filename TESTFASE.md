# Testfase 1: voorbereiding (stap C1 uit "Voorbereiding bouw Better Art-platform")

Datum: 2026-12-12. Bron: het plan-document (Claude Docs). Eerdere chats en het technisch ontwerp/de blueprint waren niet beschikbaar.

## Wat is gebouwd
`prototype/index.html` is een klikbaar prototype zonder hosting en zonder build-stap: open het bestand in een browser.
- Rolkiezer rechtsboven (Super Admin, Better Art Manager, CN Law Finance, Collections Staff, Founding Member).
- Dashboard: overzicht, leden met onboardingfases, catalogus met rechtenstatus, campagnes met klikken per advertentie, facturen met 85/15-uitsplitsing, Member Portal.
- Alles is nepdata (`prototype/data.js`).
- `test/logic.test.js`: 11 geautomatiseerde controles. Draaien met `node test/logic.test.js`.

## Wat ging goed
- Geldlogica rekent in hele centen. Getest: bij elk bedrag van 0 t/m 999 cent is maker + platform exact gelijk aan het totaal, dus geen verloren cent.
- Ongeldige invoer (kommabedrag, percentage boven 100) wordt geweigerd in plaats van stil verkeerd gerekend.
- Rechten per rol werken: elke rol ziet alleen eigen schermen, en een directe link naar een verboden scherm geeft "Geen toegang". Gecontroleerd in een echte browser voor alle 5 rollen en alle schermen.
- Geen console-fouten, geen leeg scherm, geen horizontaal scrollen op telefoonbreedte (390 px).
- Het prototype heeft niets extra's nodig (zoals het plan zegt) en draait zonder server.

## Wat ging fout of is nog niet af
1. **Geen toegang tot eerdere chats.** Alleen het plan-document was leesbaar. Alles hieronder dat een "aanname" heet, had ik normaal uit die chats gehaald.
2. **Blueprint en technisch ontwerp ontbreken.** De "vijf schermen uit de blueprint" en "routes uit Bijlage A" zijn niet gebouwd. Het portal heeft nu een eigen invulling.
3. **Rechtenmatrix is een aanname.** B1 (wie krijgt welke rol) is niet ingevuld, dus `ACCESS` in `prototype/logic.js` is mijn gok. Moet door jou worden bevestigd.
4. **Tarieven zijn aannames.** 85/15 staat in het plan. Het Founding Member-percentage (88%) en de klikvergoeding (5 cent) heb ik verzonnen omdat B3 leeg is.
5. **Afrondingsregel is niet besloten.** Bij oneven bedragen krijgt de maker de afgeronde cent en Better Art de rest. Of dat juridisch en fiscaal zo mag, moet je juriste/finance bevestigen.
6. **Niets getest met echte mensen.** C2 (feedback van jou, je juriste en een Founding Member) moet nog.
7. **De werkwijze met review apps is niet getest.** Scalingo (stap D) bestaat nog niet, dus de keten voorstel → review app → goedkeuren → live is nog niet uitgeprobeerd.
8. **Prototype is statisch.** Geen echte login, geen tweestapsverificatie, geen database, geen auditlog. Dat komt in E1. Rolkiezer is alleen om te kijken, geen beveiliging.
9. **Geen visuele review door een mens.** Ik heb een screenshot gemaakt (`prototype/screenshot-geld.png`) en de structuur gecontroleerd, maar niet of het "mooi" of herkenbaar is voor Better Art.

## Open punten voor jou (blokkeren de echte bouw)
- Plak of deel blueprint en technisch ontwerp, zodat de schermen kloppen.
- Bevestig of corrigeer de rollenmatrix (B1) en percentages (B3).
- Stap A start nu: Scalingo, GitHub-organisatie, Mollie Connect, domein, achtervang. Die hebben de langste wachttijd.

---

# Testfase 1b: het React-ontwerp van het interne dashboard

Bron: de React-code die je in de chat plakte. Staat nu in `app/` (Vite + React 18). Starten: `cd app && npm install && npm run dev`.
`prototype/` hierboven is mijn eerdere eigen versie en is hiermee vervangen als referentie. De 85/15-logica en tests daarin blijven bruikbaar.

## Wat ging goed
- Het ontwerp draait ongewijzigd en bouwt (`vite build`, 207 kB, 59 kB gzip).
- Alle 7 schermen (Dashboard, Members, Catalogue, Legal, Collections, Tour, Firm) openen zonder runtime-fouten of console-errors, in een echte browser doorgeklikt.
- Zoeken, filteren, sorteren, detailpagina met 4 tabs en alle modals werken.
- Stijl (crème/bordeaux, Georgia) is consistent.

## Wat ging fout of klopt niet
**Inhoudelijk (belangrijk, raakt geld):**
1. **Uitbetalingspercentage is 72%, het plan zegt 85/15.** In Members > Financial is "Mgmt Fee" 28% en "Net Payout" 72%. Ook de Legal-tekst en Settings ("Payout Rate 72") zeggen 72%. Het plan (B3) noemt 85/15. Een van beide klopt niet; jij moet beslissen welke. Dit is de belangrijkste open vraag.
2. **Collections-cijfers kloppen niet.** "Total Claimed" toont €2.420 met "3 cases", maar er zijn 5 zaken. "Collected €520" en "In Progress €1.480" zijn hardgecodeerd en tellen de zaak met status "Claimed" (€420) niet mee. Firm zegt "5 cases, €2.2k", dat is ook niet gelijk aan €2.420.
3. **Alleen Annastashia/Super Admin.** Er is geen rolwissel. De rollen uit het plan (Better Art Manager, CN Law Finance, Collections Staff, Founding Member) en hun rechten ontbreken.
4. **Geld staat als tekst** ("€1.200") en wordt met `parseInt` en regex omgezet. Dat breekt zodra er een bedrag met decimalen of een andere notatie komt. Moet naar hele centen (zoals `prototype/logic.js`).
5. **Echte namen in de nepdata?** Opgelost in 1c: alle namen zijn fictief.

**Functioneel:**
6. **Niets wordt opgeslagen.** Add Member: formulier invullen en bevestigen geeft een succesmelding, maar de lijst blijft op 20 (getest). Edit en Remove doen hetzelfde. De ledenlijst is een vaste constante.
7. **Member Portal is een lege staat.** Klikken op een lid toont alleen een melding en het scherm blijft leeg. Het eigenlijke portal ontbreekt dus, ondanks dat je schreef "dit is het member portal": bij dat bericht kwam geen bijlage of link mee. Stuur die opnieuw.
8. **Veel vaste cijfers.** Tour ("Active Tours 2"), onboarding per lid en financiële kwartaalverdeling (55%/45%) zijn gesimuleerd, niet berekend uit data.
9. **Geen echte login, 2FA of auditlog**, zoals verwacht in dit stadium (E1).

**Techniek:**
10. **Dubbele stijlsleutels.** Op meerdere plekken staan `border` en `borderBottom`/`borderLeft` dubbel in dezelfde stijl (esbuild waarschuwt). Daardoor geldt de laatste, en zijn bedoelde randen soms onzichtbaar.
11. **Niet mobiel bruikbaar.** Vaste breedtes (zijbalk 172 + rechterpaneel 230): bij 390 px is de pagina 518 px breed en scrolt horizontaal. Voor een intern dashboard acceptabel, voor het portal niet.
12. **Eén bestand van ~1000 regels** met stijlen inline. Werkt, maar is lastig te onderhouden zonder developer. Opsplitsen in componenten en data is de eerstvolgende opschoning.
13. **Ongebruikte code**: `statuses`, `Icon star/eye/camera/film/mic`, `navItems.tour` mismatch (navItems bevat 7 items maar `slice(0,6)` toont Firm apart).

## Besluiten die ik van je nodig heb
- 72% of 85/15?
- Zijn de namen in het ontwerp fictief?
- Stuur het Member Portal opnieuw (link of plak).
- Wil je dat ik eerst de bugs 2, 4, 6 en 10 repareer (nog zonder backend), of eerst op het portal wachten?

---

# Testfase 1c: bugs opgelost en benodigde invoer ingevuld

Uitgangspunten van jou: 72% aanhouden (later aanpasbaar), fictieve namen, bugs oplossen, benodigde invoer in de repo.

## Opgelost (nummers verwijzen naar 1b)
| # | Probleem | Oplossing | Gecontroleerd |
|---|---|---|---|
| 1 | Percentage 72 vs 85/15 | `PAYOUT_PCT` in `config.js`, wijzigbaar in Instellingen. Alle berekeningen en de Legal-tekst volgen die waarde. | 70% wijzigt "Net payout"; 150% wordt geweigerd |
| 2 | Collections-totalen klopten niet | Totalen zijn afgeleid uit de zaken | €7.108 totaal (12 zaken), €2.635 geïnd, €4.310 lopend |
| 3 | Alleen Super Admin | 5 rollen met schermmatrix; rollenwisselaar rechtsboven | Collections Staff: 3 schermen; Founding Member: alleen portal |
| 4 | Geld als tekst | Bedragen in hele centen (`money.js`); invoer "1.200,50" wordt omgezet; ongeldige invoer geweigerd | Foutmelding bij "abc" |
| 5 | Echte namen | Alle leden, partijen, locaties en managers zijn fictief. Organisatienamen uit het ontwerp (CN Law Finance, Novitasz, Better Art) zijn blijven staan. | Visueel gecontroleerd |
| 6 | Niets opgeslagen | Toevoegen, bewerken, archiveren, werken, zaken, shows, onboardingstappen en statussen werken echt | 21 leden na toevoegen, 20 na archiveren |
| 7 | Member Portal was leeg | Echt portal: werken, uitbetalingen (netto), onboarding, lid kiezen | Ontvangen (netto) klopt met het percentage |
| 8 | Vaste cijfers | Tellers en totalen komen uit de data; de kwartaalverdeling 55/45 is weg | Via de data gecontroleerd |
| 10 | Dubbele stijlsleutels | Stijlen staan in `styles.css` als klassen | Build zonder waarschuwingen |
| 11 | Niet mobiel bruikbaar | Responsief: rechterpaneel onder 1100 px verborgen, zijbalk wordt een balk bovenaan, tabellen scrollen binnen hun vak | 390 px: geen paginascroll op alle 8 schermen |
| 12 | Eén groot bestand | Opgesplitst: `config.js`, `data.js`, `money.js`, `ui.jsx`, `views.jsx`, `App.jsx`, `styles.css` | Build slaagt |
| 13 | Ongebruikte code | Verwijderd; één navigatielijst | n.v.t. |

Extra: knoppen die alleen een melding gaven (PDF, Q2-rapporten, "Navigating to…") zijn verwijderd of werken nu echt. CSV-export werkt. PDF-rapportages horen bij E4 en E5.
Extra: tags op het donkere rechterpaneel waren onleesbaar; opgelost.

## Ingevuld in de repo
`docs/fase1-invoer.md` bevat de invoer voor de plan-stappen B1 t/m B4 en C3, met per waarde de status (aanname, bevestigd of open). Een wijziging van het percentage gaat via `config.js` of Instellingen.

## Test
Browsertest met 18 controles: rollen, toevoegen/bewerken/archiveren, bedragen, instellingen, portal en mobiele breedte. Alle geslaagd, geen console-fouten. Het testscript staat niet in de repo.

## Nog open
- Bevestigen: 72% (B3), rollenmatrix (B1), afrondingsregel, klikvergoeding.
- Onboardingfases samenvoegen (B2): ontwerp gebruikt andere statussen dan het plan.
- Teksten en e-mails (B4) en scope (C3) bevestigen.
- Portal-ontwerp opnieuw sturen. Het huidige portal is een tussenversie op basis van het interne ontwerp.
- Gegevens worden nog niet opgeslagen na herladen. Dat hoort bij E1.

---

# Testfase 1d: bevestigde tarieven verwerkt

Datum: 2026-12-14. De opdrachtgever heeft de tarieven bevestigd. Die zijn verwerkt in de invoerlijst, de rekenlogica, de React-app en het prototype.

## Wat is veranderd
- `app/src/config.js`: `PAYOUT_PCT` en `CLICK_CENTS` zijn vervangen door `TARIFF` (Regular 72% incasso / 85% licentie, Founding 90%, klik 15 cent, 90/10) en `FOUNDING_WARNING_DAYS = 30`.
- `app/src/tariffs.js` (nieuw): percentage per lid en soort, einde van het eerste jaar, melding, klikvergoeding, datumcontrole.
- Leden: Founding Member met startdatum (zes fictieve Founding Members), tarief en datum van de laatste bevestiging. Bij "Add member" kies je het soort lid.
- Zaken: soort incasso of licentie. Het netto per zaak volgt het tarief van het lid en de soort.
- Dashboard: melding "Founding rate: action needed" voor leden waarvan het eerste jaar binnen 30 dagen afloopt, of is afgelopen, en waarvan het tarief niet is bevestigd.
- Members: financieel tabblad per zaak met soort en percentage; bevestiging van het tarief via Edit.
- Instellingen: het veld voor het uitbetalingspercentage is verwijderd.
- Firm: de bevestigde tarieven.
- Prototype: klikken per periode optellen en één keer verdelen; tarief per lid en soort; facturen met soort; `prototype/screenshot-geld.png` vernieuwd.

## Testresultaten
| Test | Resultaat |
|---|---|
| `npm test` in `app/` (node:test) | 19 van 19 geslaagd |
| `node test/logic.test.js` (prototype) | 16 van 16 geslaagd |
| Browsertest (Playwright, 1440 px en 390 px) | 32 van 32 geslaagd, geen console-fouten, geen horizontale paginascroll op telefoonbreedte |
| `npx vite build` in `app/` | geslaagd |
| Prototype in de browser | Geld: 90% en 72/85% correct. Campagnes: 2760 klikken = €414,00, waarvan €372,60 naar de maker. Geen fouten. |

Controlegetallen:
- 1.000 klikken = €150,00: €135,00 voor de maker, €15,00 voor Better Art.
- 3 klikken = €0,45: 40,5 cent wordt 41 cent voor de maker, 4 cent voor Better Art.
- Liam (eerste jaar eindigt 30-12-2026): melding. Noor (eindigt 01-03-2027): geen melding. Sanne (eindigde 01-06-2026, niet bevestigd): melding.

## Wat ging goed
- Alle tarieven staan op één plek (`TARIFF`). Het tarief per lid en soort komt uit één functie (`makerPctFor`), in de app en het prototype.
- De klikregel is getest op de som: voor 0 t/m 999 klikken is maker + Better Art altijd gelijk aan het totaal.
- De melding verdwijnt pas na bevestiging, en niet bij het simpelweg verstrijken van de datum.

## Wat ging fout of is nog niet af
1. **Testnamen fout gevonden en hersteld.** In `test/logic.test.js` stond "1000 klikken = 15,00 euro". Dat is €150,00. De asserts (centen) waren al juist.
2. **De browsertest hangt af van de datum.** De melding van Liam en Sanne klopt op 14-12-2026. Op een andere datum wijzigen de verwachte uitkomsten.
3. **Bevestigingen gaan verloren bij herladen.** Dat is de bekende beperking van het prototype (E1).
4. **De klikvergoeding staat niet in de React-app**, alleen in het prototype en de tests. De app heeft nog geen campagnes.
5. **Het tarief wordt niet afgedwongen op serverniveau.** Er is geen backend.
6. **Startdatums zijn verzonnen** om de melding te testen. De echte datums moeten van de opdrachtgever komen.
7. **Aannames in de code:** halve cent naar boven afronden; het eerste jaar eindigt op 28 februari bij een startdatum op 29 februari; welke zaken licentie zijn, is verzonnen.

## Open
- Tarief voor tourvergoedingen.
- Afrondingsregel bij een halve cent (juridisch en fiscaal).
- Soort per echte zaak bevestigen.
- Tarief na het eerste jaar: welk percentage per Founding Member, en wie legt dat vast.
- B1, B2, B4, C3 en het originele portal-ontwerp, zoals eerder vermeld.

---

# Testfase 1e: tarief Regular Member gewijzigd naar 85/15

Datum: 2026-12-15. Op verzoek van de opdrachtgever.

## Wijziging
- Regular Member: incasso en uitbetalingen van 72% naar 85%. Licentie blijft 85%.
- Klikvergoeding Regular Member: van 90/10 naar 85/15 (12,75 cent voor de maker per klik, 2,25 cent voor Better Art).
- Founding Member: ongewijzigd. 90% op alle inkomsten, klikken ook 90/10.

## Wat is aangepast
- `app/src/config.js`: `TARIFF.regular` is 85/85. `klikMakerPct` is nu per soort lid: `{ regular: 85, founding: 90 }`.
- `app/src/tariffs.js`: `klikPctFor(member)` (nieuw). `clickShare(member, clicks)` krijgt nu het lid mee.
- `app/src/views.jsx`: de Firm-pagina toont de klikpercentages per soort lid.
- `prototype/logic.js`, `prototype/app.js`, `prototype/data.js`: `klikSplit(member, clicks)`, tarieven en tekst.
- Tests, `docs/fase1-invoer.md` en `prototype/screenshot-geld.png` bijgewerkt.

## Testresultaten
| Test | Resultaat |
|---|---|
| `npm test` in `app/` (node:test) | 22 van 22 geslaagd |
| `node test/logic.test.js` (prototype) | 18 van 18 geslaagd |
| Browsertest (Playwright) | 32 van 32 geslaagd, geen console-fouten |
| `npx vite build` in `app/` | geslaagd |
| Prototype in de browser | Alle bedragen controleren met de nieuwe percentages. Geen fouten. |

Controlegetallen:
- Regular, 1.000 klikken = €150,00: €127,50 voor de maker, €22,50 voor Better Art.
- Regular, 3 klikken = 45 cent: 38,25 cent wordt 38 voor de maker, 7 voor Better Art.
- Regular, campagne met 310 klikken = €46,50: 3.952,5 cent wordt 3.953 voor de maker (€39,53), €6,97 voor Better Art. Dit is de halve-centregel.
- Leila (Regular, incasso, €640,00): €544,00 netto.
- Founding, 1.000 klikken: €135,00 voor de maker, €15,00 voor Better Art (ongewijzigd).

## Aandachtspunten
- Klikken van Founding Members zijn 90/10 gehouden. Het verzoek noemde alleen Regular Members. Bevestigen.
- Het Founding-percentage na het eerste jaar, dat per lid kan veranderen, geldt niet voor klikken. Klikken blijven vast 90/10.
- Met 85% voor incasso én licentie is er nu geen verschil meer tussen de twee soorten voor Regular Members. De twee instellingen blijven apart in `config.js`, zodat ze later weer uit elkaar kunnen.
