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
