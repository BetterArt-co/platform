# Fase 1: benodigde invoer

Dit document is de invoerlijst voor de bouw van fase 1 (plan stap B en C3). Per onderdeel staat de waarde die nu in de code zit, en de status.

- **Aanname**: ingevuld zodat het systeem werkt. Moet door jou worden bevestigd of aangepast.
- **Bevestigd**: door jou ingevuld.
- **Open**: nog niet ingevuld.

Alle namen, partijen, locaties en bedragen in de testdata zijn fictief.

## Tarieven (B3)

| Onderdeel | Waarde nu | Status | Waar in de code |
|---|---|---|---|
| Uitbetaling aan maker | 72% van het bruto bedrag | Aanname, later aan te passen | `app/src/config.js` (`PAYOUT_PCT`), ook in Instellingen in de app |
| Platformkosten | 28% (rest van het bruto bedrag) | Volgt uit het percentage hierboven | `app/src/money.js` (`splitAmount`) |
| Voorkeurspercentage Founding Members | Gelijk aan het standaardpercentage | Aanname, geen apart tarief ingesteld | Nog niet gebouwd |
| Klikvergoeding | 5 cent per klik | Aanname uit het prototype | `app/src/config.js` (`CLICK_CENTS`), nog niet gekoppeld (komt in E3) |
| Afrondingsregel | Maker krijgt de afgeronde cent, platform de rest | Open: juridisch en fiscaal te bevestigen | `app/src/money.js` |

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

Velden per lid: nummer, naam, type, twee platforms, status, manager, tags, interne notities, aanmelddatum, aantal gedane onboardingstappen.

- **Statussen (in de app):** Active, Onboarding, Monitoring, Inactive. Aanname.
- **Onboardingfases uit het plan:** Uitgenodigd, Gesprek, Getekend, Onboarding, Actief. **Open:** deze fasen en de statussen hierboven moeten samengevoegd of gekozen worden.
- **Onboardingstappen (7):** contract en welkomstpakket, welkomstpakket verstuurd, onboardingcall, catalogus-intake, quick scan, monitoring actief, eerste rapport. Aanname uit het ontwerp.
- **Dossierstatussen (incasso):** Detected, Claimed, In Progress, Collected. Aanname uit het ontwerp.

## Teksten en documenttypen (B4)

- Documenttypen in de app: Quick scan, Template, Contract, Other. Aanname.
- E-mailteksten, modelcontracten per profieltype en onboardingteksten: **Open**. Nog niet in de repo.

## Scope fase 1 (C3)

Voorstel, nog te bevestigen:

- **Moet erin:** ledenbeheer, catalogus met rechtenstatus, incassodossiers met statusovergangen, dashboard, Member Portal (alleen lezen), instellingen voor het uitbetalingspercentage.
- **Mag erin:** tourplanning, firma-overzicht, CSV-export.
- **Later (fase 2 en 3):** juridisch dossier met uploads, PDF-rapporten, e-mail, betalingen via Mollie, opslag van bestanden, automatisch opsporen van hergebruik, koppelingen met Exact en WhatsApp.

## Wat de app nog niet doet

- Gegevens worden alleen in het geheugen van de browser bewaard. Bij herladen is alles weer testdata. Opslag hoort bij E1.
- Geen echte login, tweestapsverificatie of auditlog (E1).
- Geen import van de Founding Member-dossiers (E2).
- Geen PDF- of e-mailfuncties (E4 en E5).
