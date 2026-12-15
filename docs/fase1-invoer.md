# Fase 1: benodigde invoer

Dit document is de invoerlijst voor de bouw van fase 1 (plan stap B en C3). Per onderdeel staat de waarde die nu in de code zit, en de status.

- **Bevestigd**: door de opdrachtgever ingevuld en akkoord.
- **Aanname**: ingevuld zodat het systeem werkt. Moet nog worden bevestigd of aangepast.
- **Open**: nog niet ingevuld.

Alle namen, partijen, locaties en bedragen in de testdata zijn fictief.

**Bijgewerkt 15-12-2026.** Op verzoek van de opdrachtgever is het tarief van de Regular Members gewijzigd naar 85/15, ook op klikken. De Founding-regels zijn ongewijzigd. Zie "Wijzigingen" onderaan.

## Tarieven (B3)

| Onderdeel | Waarde | Status | Waar in de code |
|---|---|---|---|
| Regular Member: incasso en uitbetalingen | 85% naar de maker, 15% Better Art | Gewijzigd 15-12-2026 (was 72%) | `app/src/config.js` (`TARIFF.regular.incasso`), `prototype/logic.js` |
| Regular Member: licentie-inkomsten | 85% naar de maker, 15% Better Art | Bevestigd (ongewijzigd) | `TARIFF.regular.licentie` |
| Founding Member: eerste jaar | 90% naar de maker, 10% Better Art, op alle inkomsten (licenties, incasso en uitbetalingen) | Bevestigd | `TARIFF.founding.startPct`, veld `founding` per lid |
| Founding Member: startdatum | Per lid vastgelegd. Het eerste jaar loopt een jaar vanaf die datum. | Bevestigd (regel). Datums in de testdata zijn fictief. | `app/src/data.js` (`FOUNDING_START`), veld in "Add member" |
| Founding Member: na het eerste jaar | Geen automatische overgang naar een ander tarief. Het ingestelde percentage blijft staan tot een beheerder het aanpast. Het tarief wordt door Better Art in overleg met het lid bepaald. | Bevestigd (regel). Het percentage per lid is open. | `member.founding.makerPct`, Edit member |
| Melding voor het tarief na het eerste jaar | 30 dagen voor afloop verschijnt een melding op het dashboard. De melding blijft staan tot het tarief is bevestigd (Edit member, "Rate confirmed"). | Bevestigd | `FOUNDING_WARNING_DAYS`, `foundingReviewDue` in `app/src/tariffs.js` |
| Klikvergoeding | 15 cent per klik (€0,15) | Bevestigd | `TARIFF.klikCents` |
| Verdeling klikvergoeding, Regular Member | 85% naar de maker (12,75 cent per klik), 15% naar Better Art (2,25 cent per klik) | Gewijzigd 15-12-2026 (was 90/10) | `TARIFF.klikMakerPct.regular`, `klikPctFor` en `clickShare` (app), `klikSplit` (prototype) |
| Verdeling klikvergoeding, Founding Member | 90% naar de maker (13,5 cent per klik), 10% naar Better Art (1,5 cent per klik) | Ongewijzigd. Het verzoek noemde alleen Regular Members. Bevestigen. | `TARIFF.klikMakerPct.founding` |
| Rekenvolgorde klikken | Eerst alle klikken per periode optellen, dan het totaal in hele centen berekenen, dan één keer verdelen. Niet per klik afronden. | Bevestigd | `clickShare`, `klikSplit` |
| Afrondingsregel bij een halve cent | De maker krijgt het afgeronde bedrag (halve cent naar boven), Better Art de rest. Zo klopt de som altijd. | Aanname in de code. Juridisch en fiscaal te bevestigen. | `app/src/money.js` (`splitAmount`), `prototype/logic.js` (`split`) |
| Soort per zaak (incasso of licentie) | Bij elke zaak kies je de soort. Het tarief van het lid geldt per soort. | Aanname in de testdata: welke fictieve zaken licentie zijn. Per echte zaak te bevestigen. | `app/src/data.js` (`CASE_SEED`), veld `soort` |
| Tarief voor tourvergoedingen (fees) | Nu niet in de uitbetalingen opgenomen | Open | nog niet gekoppeld |
| Startdatum op 29 februari | Het eerste jaar eindigt op 28 februari | Aanname | `addYear` in `app/src/tariffs.js` |

## Rollen en schermen (B1)

| Rol | Schermen | Status |
|---|---|---|
| Super Admin | Alles | Aanname |
| Better Art Manager | Dashboard, Members, Catalogue, Collections, Tour, Firm, Portal | Aanname |
| CN Law Finance | Dashboard, Members, Legal, Collections, Firm | Aanname |
| Collections Staff | Dashboard, Members, Collections | Aanname |
| Founding Member | Alleen Member Portal | Aanname |

De rollenwisselaar rechtsboven is alleen voor demo. Er is nog geen echte login (E1).

## Ledenstructuur (B2)

Velden per lid: nummer, naam, type, twee platforms, status, manager, tags, interne notities, aanmelddatum, aantal gedane onboardingstappen, soort lid (Regular of Founding) en, bij Founding, de startdatum, het tarief en de datum van de laatste bevestiging.

- **Statussen (in de app):** Active, Onboarding, Monitoring, Inactive. Aanname.
- **Onboardingfases uit het plan:** Uitgenodigd, Gesprek, Getekend, Onboarding, Actief. **Open:** deze fasen en de statussen hierboven moeten samengevoegd of gekozen worden.
- **Onboardingstappen (7):** contract en welkomstpakket, welkomstpakket verstuurd, onboardingcall, catalogus-intake, quick scan, monitoring actief, eerste rapport. Aanname uit het ontwerp.
- **Dossierstatussen (incasso):** Detected, Claimed, In Progress, Collected. Aanname uit het ontwerp.

## Teksten en documenttypen (B4)

- Documenttypen in de app: Quick scan, Template, Contract, Other. Aanname.
- E-mailteksten, modelcontracten per profieltype en onboardingteksten: **Open**. Nog niet in de repo.
- Tekst van het Founding Member-contract: de testdata noemt de regel van 90% in het eerste jaar en de bevestiging na het eerste jaar. De juridische tekst is **Open**.

## Scope fase 1 (C3)

Voorstel, nog te bevestigen:

- **Moet erin:** ledenbeheer, catalogus met rechtenstatus, incassodossiers met statusovergangen, dashboard (incl. de melding voor Founding-tarieven), Member Portal (alleen lezen), tarieven zoals hierboven, vastgelegd per lid en in `config.js`.
- **Mag erin:** tourplanning, firma-overzicht, CSV-export.
- **Later (fase 2 en 3):** juridisch dossier met uploads, PDF-rapporten, e-mail, betalingen via Mollie, opslag van bestanden, automatisch opsporen van hergebruik, koppelingen met Exact en WhatsApp.

## Wat de app nog niet doet

- Gegevens worden alleen in het geheugen van de browser bewaard. Bij herladen is alles weer testdata, ook bevestigingen van tarieven. Opslag hoort bij E1.
- Geen echte login, tweestapsverificatie of auditlog (E1). Wie het tarief bevestigt, wordt niet vastgelegd.
- Het tarief wordt in de app niet op serverniveau afgedwongen. Dat hoort bij de backend (E1).
- Standaardtarieven (85%, 90%, klikvergoeding) staan in `config.js`. Wijzigen daarvan is een codewijziging. In het scherm is alleen het percentage per Founding Member aan te passen.
- Het uitbetalingspercentage in Instellingen is verwijderd: het tarief hoort bij het lid of bij `config.js`.
- De klikvergoeding staat in het prototype en in de tests, niet in de React-app (die heeft nog geen campagnes).
- Geen import van de Founding Member-dossiers (E2).
- Geen PDF- of e-mailfuncties (E4 en E5).

## Open punten voor de opdrachtgever

1. Tarief voor tourvergoedingen: naar de maker, en welk percentage?
2. Founding-startdatum op 29 februari: eindigt het eerste jaar op 28 of 1 maart? Nu: 28 februari.
3. Afrondingsregel bij een halve cent: nu naar boven, de maker krijgt het afgeronde bedrag. Juridisch en fiscaal bevestigen.
4. Soort per zaak: welke echte dossiers zijn licentie en welke incasso?
5. Tarief na het eerste jaar: welk percentage per Founding Member, en wie legt dat vast? De app houdt het bij tot een beheerder het aanpast.
6. Rollenmatrix (B1), onboardingfases (B2), teksten (B4) en scope (C3): nog te bevestigen.
7. Het originele Member Portal-ontwerp: nog niet ontvangen. Het portal in de app is een tussenversie.
8. Klikken van Founding Members: nu 90/10 gehouden, omdat het verzoek alleen Regular Members noemde. Bevestigen.

## Wijzigingen

- **15-12-2026**, op verzoek van de opdrachtgever: Regular Member incasso en uitbetalingen van 72% naar 85%. Klikvergoeding Regular Member van 90/10 naar 85/15. Licentie (85%) en Founding Member (90%, ook op klikken) zijn ongewijzigd.
- **14-12-2026**: eerste bevestiging van de tarieven, met Founding-startdatum, melding en klikvergoeding.
