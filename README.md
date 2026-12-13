# AMF Alfa

En fristående, interaktiv lärplattform för arbete med folksamling på Alfa-nivån.

**Kursmål:** Studenten skall ha kunskap och förståelse om hur man arbetar med folksamling i ”Alfa-nivån”.

## Inför lektionen om staketering

[Öppna Staketering & GTF](https://denniswessman-hub.github.io/amf-alfa/#staketering). Jämför köledning, tillträdesförbud och en avspärrad brottsplats. Motivera vilken betydelse beslutet, syftet och personens agerande har. Pröva sedan [scenariot om trängsel](https://denniswessman-hub.github.io/amf-alfa/#scenario/staket) och repetera med de tolv frågorna i fördjupningen.

[Visa lagkorten för staketering](https://denniswessman-hub.github.io/amf-alfa/#lagstiftning/staketering). Fördjupningen ligger utanför de sex grundavsnitten. Tidigare framsteg och fråge-ID:n finns kvar.

## Innehåll

- Sex kunskapsavsnitt med reflektionsfrågor och egen studiemarkering.
- 72 quizfrågor med källhänvisningar, blandade svarsalternativ och förklaringar.
- Sökbara frågor och svar samt repetitionskort från samma frågebank.
- Sju fiktiva scenarier med återkoppling och exempel på resonemang.
- 32 lagkort med länkar till officiell författningstext.
- Interaktiva förklaringar av konfliktreducerande principer, lägesbarometern och olika roller i en folksamling.

Sidan är anpassad för mobil och dator. Framsteg sparas i webbläsarens localStorage. Ingen inloggning, analysmätning eller extern tjänst krävs för övningarna.

## Källor och avgränsning

Bearbetade sammanfattningar utifrån sex tillhandahållna kursfiler. Originalfilerna ingår inte i det offentliga repot. Källförteckningen och rättelser av motsägelser eller äldre rättsuppgifter finns på sidan under **Källor**.

Grundavsnittens lagstöd och juridiska facit kontrollerades mot publicerade författningstexter den **22 oktober 2026**. Lagstödet i fördjupningen kontrollerades den **13 december 2026**. Där finns även länkar till rättskällor och till Hansson, Borglund och Ander (2021) om GTF. Kontrollera senare ändringar innan uppgifterna används på nytt. Innehållet är studiestöd, inte officiell polisiär vägledning, praktisk behörighet eller ett examinationsfacit.

Huvudillustrationen är AI-genererad och visar en fiktiv situation. Inga myndighetslogotyper eller originalbilder från kursmaterialet används.

## Drift

Statisk HTML, CSS och JavaScript utan byggsteg eller externa beroenden. GitHub Pages publicerar från `main`, katalog `/ (root)`.

Öppna via en vanlig lokal HTTP-server för förhandsvisning. Filen `release.json` anger version och SHA-256 för publicerade webbassets.

## Filer

- `index.html` – sidans ram, metadata och navigering.
- `styles.css` – responsiv design, fokusmarkering och utskriftsregler.
- `data.js` – kunskapsavsnitt, rättskällor, lagkort och rättelser.
- `questions.js` – frågor, svar och scenarier.
- `staketering.js` – lektionsavsnittet, jämförelsefallen och kompletterande källor.
- `app.js` – interaktioner och lokal lagring.
- `assets/` – egna illustrationer och ikon.

Version 1.1.0.
