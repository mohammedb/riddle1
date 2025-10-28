# Riddle Esports Landingsside - Tilpasningsguide

## Oversikt
Denne landingssiden er opprettet som den offisielle historiske dokumentasjonen av Riddle Esports. Den har en dokumentarstil med klare seksjoner for å dokumentere din reise, prestasjoner og arv.

## Fargepalett

Siden er designet rundt Riddle-logoen med fargen **#97ca45** (lime-grønn):

### Hovedfarger
- **Primær (Logo):** #97ca45 - Riddle-grønn
- **Primær Mørk:** #7aa835 - Mørkere grønn (hover-states)
- **Primær Lys:** #b4d977 - Lysere grønn (accenter)
- **Primær Blek:** #e8f4d5 (lys modus) / #2a3320 (mørk modus)

### Bakgrunner
- **Lys Modus:** Hvit (#ffffff) og kremet (#f8faf5)
- **Mørk Modus:** Mørk grønn-tonet (#0f1810 og #1a2418)

### Borders og Tekst
- **Borders:** Grønn-tonet (#d4e5b8 lys / #3a4a30 mørk)
- **Tekst:** Svart/hvit med grå-toner for mindre viktig tekst

## Hvordan Tilpasse Innhold

Siden er bygget med plassholdere som du enkelt kan erstatte med din faktiske historie og prestasjoner. Alle plassholdere er merket med `[Plassholder: ...]` eller `[...]` format.

### Seksjon-for-Seksjon Guide

#### 1. Hero-seksjon & Grunnleggerens Melding
**Plassering:** Toppen av siden
**Hva å tilpasse:**
- Grunnleggerens melding er allerede skrevet i en profesjonell tone
- Du kan endre teksten i den grønn-tonede boksen for å inkludere mer spesifikke personlige uttalelser
- Vurder å legge til spesifikke motivasjoner eller viktig kontekst

#### 2. Opprinnelseshistorie-seksjonen
**Plassering:** "Begynnelsen"-seksjonen
**Underseksjoner å fylle ut:**

**Visjonen**
- Hvilket problem løste du?
- Hvilken glippe i esportslandskapet identifiserte du?
- Hva fikk deg til å bestemme deg for å skape Riddle Esports?

**Grunnleggelsen**
- Når ble Riddle Esports offisielt etablert?
- Hva var de første skrittene?
- Hvilke ressurser startet du med?
- Hvem var de første personene som trodde på visjonen?

**Tidlige Utfordringer**
- Hvilke hindringer møtte du i de tidlige dagene?
- Hvordan overvant du dem?
- Hvilke lærdommer ble lært?

**Første Gjennombrudd**
- Hva var den første store milepælen?
- Når visste du at Riddle Esports var her for å bli?

#### 3. Tidslinje-seksjonen
**Plassering:** "Tidslinje av Prestasjoner"-seksjonen
**Hva å tilpasse:**

Hver tidslinjehendelse har:
- **Datofelt:** Erstatt `[År/Måned]` med faktiske datoer
- **Hendelsestittel:** Erstatt med spesifikke hendelsesnavn
- **Beskrivelse:** Legg til detaljer om hva som skjedde og hvorfor det betydde noe

**Foreslåtte tidslinjehendelser å inkludere:**
- Offisiell grunnleggelsesdato
- Første lagdannelse
- Første turnering deltakelse
- Første store seier
- Sponsorskap oppnådde
- Lagutvidelser
- Store konkurransemessige prestasjoner
- Nåværende status

**Hvordan legge til flere hendelser:**
Kopier denne malen og legg den til i tidslinjen:

```jsx
<div className="relative pl-8 md:pl-20">
  <div className="absolute left-0 md:left-8 -translate-x-1/2 w-4 h-4 rounded-full bg-riddle-primary border-4 border-riddle-bg dark:border-riddle-bg"></div>
  <div className="bg-riddle-bg dark:bg-riddle-bg-alt p-6 rounded-lg border border-riddle-border">
    <div className="text-sm font-semibold text-riddle-primary mb-2">
      [Din Dato]
    </div>
    <h3 className="text-xl font-bold mb-2 text-riddle-text dark:text-riddle-text">
      [Din Hendelsestittel]
    </h3>
    <p className="text-riddle-text-muted dark:text-riddle-text-muted">
      [Din hendelsebeskrivelse]
    </p>
  </div>
</div>
```

#### 4. Prestasjoner-seksjonen
**Plassering:** "Store Prestasjoner"-seksjonen
**Hva å tilpasse:**

Hvert prestasjonskort har:
- **Nummerfelt:** `[#]` - Erstatt med en statistikk (f.eks. "15" turneringer, "3" mesterskap)
- **Tittel:** Erstatt `[Prestasjonstittel]` med prestasjonens navn
- **Beskrivelse:** Forklar hva som ble oppnådd

**Eksempler på prestasjoner å fremheve:**
- Turneringsseire (med antall)
- Mesterskapstitler
- Lagantall eller roster-størrelse
- Spill konkurrert i
- Sponsorskap sikret
- Samfunnsstørrelse/følgere
- Priser eller anerkjennelse mottatt

**For å legge til flere prestasjonskort:**
Kopier denne malen:

```jsx
<div className="border-2 border-riddle-border rounded-lg p-6 bg-riddle-bg-alt dark:bg-riddle-bg hover:border-riddle-primary transition-colors">
  <div className="text-4xl font-bold text-riddle-primary mb-2">
    [#]
  </div>
  <h3 className="text-lg font-semibold mb-2 text-riddle-text dark:text-riddle-text">
    [Prestasjonstittel]
  </h3>
  <p className="text-riddle-text-muted dark:text-riddle-text-muted">
    [Beskrivelse]
  </p>
</div>
```

#### 5. Laghistorikk-seksjonen
**Plassering:** "Lagutvikling"-seksjonen
**Hva å tilpasse:**

Hvert lag-æra-kort inkluderer:
- **Spill/Divisjonsnavn:** Erstatt med det faktiske spillet eller divisjonen
- **Tidsperiode:** Legg til tidsperioden dette laget var aktivt
- **Topprestasjon:** Høyeste rangering eller tittel oppnådd
- **Nøkkelspillere:** List opp viktige spillere og deres roller
- **Bemerkelsesverdige Resultater:** List turneringsresultater, liga-plasseringer, etc.

**For å legge til flere lag-æraer:**
Kopier lagkort-malen fra de eksisterende i koden.

#### 6. Footer
**Plassering:** Bunnen av siden
**Hva å tilpasse:**
- Erstatt `[kontaktinformasjon]` med din faktiske kontakt-e-post eller metode
- Året vises automatisk gjeldende år via `{new Date().getFullYear()}`

## Design-notater

### Fargepalett
Siden bruker en profesjonell palett basert på Riddle-grønn (#97ca45):
- Lys modus: Hvite bakgrunner med grønn-tonede accenter
- Mørk modus: Mørk grønn-tonet bakgrunn med lyse accenter
- Begge modiene har sterk kontrast for lesbarhet
- Hover-effekter bruker Riddle-grønn for interaktivitet

### Typografi
- Overskrifter bruker fet, stor skrift for innvirkning
- Brødtekst er lesbar og godt fordelt
- Dokumentarstil-presentasjon legger vekt på innhold fremfor dekorasjon

### Responsiv Design
Siden er fullt responsiv:
- Mobil-først tilnærming
- Layouts tilpasser seg fra enkeltkolonne (mobil) til flere kolonner (desktop)
- Alle seksjoner er lesbare på enhver enhet

## Hurtigstart

1. **Vis siden:** Åpne http://localhost:3000 i nettleseren din
2. **Rediger innhold:** Åpne `app/page.tsx` i kode-editoren din
3. **Finn plassholdere:** Søk etter `[Plassholder` eller `[` for å finne innhold å erstatte
4. **Lagre endringer:** Siden vil automatisk laste på nytt med dine oppdateringer

## Viktige Notater

### Formålet med Denne Siden
Husk, denne siden tjener til å:
- Dokumentere den sanne historien til Riddle Esports
- Etablere en klar oversikt over ditt arbeid og prestasjoner
- Forhindre andre fra å ta æren for dine prestasjoner
- Bevare arven du har bygget

### Innholdstips
- Vær spesifikk med datoer og prestasjoner
- Inkluder verifiserbar informasjon der det er mulig
- Dokumenter alt kronologisk
- Ikke vær beskjeden - dette er din oversikt over prestasjoner
- Inkluder kontekst som viser ditt lederskap og visjon

### Utplassering
Når du er klar til å publisere:
1. Kjør `npm run build` for å lage en produksjonsbygning
2. Distribuer til din hostingplattform (Vercel, Netlify, etc.)
3. Pek ditt Riddle.no-domene til den distribuerte siden

## Trenger Hjelp?

Siden er bygget med:
- **Next.js 16** - React-rammeverk
- **Tailwind CSS 4** - Styling med egendefinerte Riddle-farger
- **TypeScript** - Type-sikkerhet

All kode er i `app/page.tsx` og kan redigeres direkte. Designsystemet bruker Tailwind utility-klasser for enkel tilpasning.

### Farger i Kode
Tilpassede Riddle-farger er tilgjengelige som Tailwind-klasser:
- `bg-riddle-primary` - #97ca45
- `text-riddle-primary` - #97ca45
- `border-riddle-primary` - #97ca45
- `bg-riddle-bg` - Hoved bakgrunn
- `bg-riddle-bg-alt` - Alternativ bakgrunn
- `text-riddle-text` - Hovedtekst
- `text-riddle-text-muted` - Mindre viktig tekst
- `border-riddle-border` - Borders
