# Bonnet Weer - Wijzigingen Log

## Redesign 7 januari 2026

### Overzicht
Complete redesign van de Bonnet Weer app naar een **retro/vintage Schotse stijl** met whisky-bar sfeer, perkament texturen en klassieke typografie.

---

## Visuele Wijzigingen

### Kleurenpalet (nieuw)
Gebaseerd op echte Cameron tartans:

```css
--cameron-forest: #1A4D3E;     /* Diep bosgroen */
--cameron-navy: #1C2541;        /* Donker navy */
--cameron-crimson: #8B1E3F;     /* Wijnrood */
--cameron-gold: #C9A227;        /* Antiek goud */
--cameron-amber: #D4A017;       /* Whisky amber */

--parchment-light: #F5E6C8;     /* Licht perkament */
--parchment-mid: #E8D4A8;       /* Medium perkament */
--parchment-dark: #D4C4A0;      /* Donker perkament */

--ink-black: #2C2416;           /* Inkt zwart */
--ink-brown: #4A3728;           /* Inkt bruin */

--whisky-dark: #3D2914;         /* Whisky donker */
--whisky-warm: #8B4513;         /* Whisky warm */
```

### Typografie (Google Fonts)
- **Cinzel Decorative** - Hoofdtitel "Bonnet Weer"
- **Cinzel** - Subtitels, knoppen, labels
- **EB Garamond** - Body tekst
- **Sorts Mill Goudy** - Burns quotes (cursief)

### Achtergrond
- **Verwijderd**: Bergen en mist CSS animaties (zag er goedkoop uit)
- **Toegevoegd**: Warme whisky-bar gradient (bruin tinten)
- **Toegevoegd**: Perkament kaart als main container met gouden rand

### Tartan Integratie (vereenvoudigd)
- **Alleen**: Dunne 6px ribbons boven- en onderaan het scherm
- **Verwijderd**: Drukke tartan achtergronden op input secties
- **Gebruikt**: Cameron of Erracht tartan (webp) voor de ribbons

---

## UI Elementen

### Header
- Clan badge bovenaan (images (1).jpg)
- Verbeterde bonnet SVG met:
  - Tartan patroon in de stof
  - Gouden toorie (pompom) met glans
  - Clan badge op de bonnet
  - Subtiele gradients en schaduwen
- Titel met Cinzel Decorative font
- Motto "AONAIBH RI CHÉILE" in crimson

### Input Sectie
- Perkament-achtige achtergrond
- Label "Voer uw locatie in"
- Input veld met inkt-bruine border
- Check knop: "wax seal" stijl (crimson + gouden rand, 3D effect)

### Weather Card
- Lichte achtergrond met groene header banner
- Gouden decoratieve hoeken
- Temperatuur in Cinzel font

### Verdict Banner
- Gouden proclamatie stijl met dubbele border
- Decoratieve rode vlaggetjes aan de zijkanten
- "JA!" in Cinzel Decorative met stempel-animatie

### Burns Quote
- Groot decoratief aanhalingsteken
- Sorts Mill Goudy font (cursief)
- Rode borders links en rechts

---

## Bob Feature

### Wat is het?
Bob (met echte Cameron tartan bonnet) verschijnt als **fullscreen overlay** voordat het resultaat wordt getoond.

### Hoe werkt het?
1. Gebruiker klikt "Check"
2. Analyzing animatie draait
3. **Bob overlay verschijnt** (groot, gecentreerd)
4. Video speelt **3 seconden**
5. "Bob keurt het goed!" tekst verschijnt
6. Bob verdwijnt met fade
7. Resultaat wordt onthuld met confetti

### Technisch
- Video bestand: `WhatsApp Video 2026-01-07 at 19.01.32.mp4`
- Overlay CSS class: `.bob-overlay`
- JavaScript functie: `showBobThenResults()`

---

## Bestanden

### Toegevoegd
| Bestand | Beschrijving |
|---------|--------------|
| `images.jpg` | Cameron Ancient tartan (rood) |
| `images (1).jpg` | Cameron Clan badge met motto |
| `lochiel_hunting_muted-23675.jpg` | Lochiel Hunting Muted tartan |
| `ctrv-cme-m_cameron_of_erracht_modern_reiver_tartan-front-72dpi-rgb.webp` | Cameron of Erracht Modern tartan |
| `WhatsApp Video 2026-01-07 at 19.01.32.mp4` | Bob video |

### Gewijzigd
| Bestand | Wijzigingen |
|---------|-------------|
| `index.html` | Complete redesign (CSS, HTML structuur, JavaScript) |

---

## Animaties

### Perkament
- `unfurlParchment` - Fade-in bij laden

### Bonnet
- `gentleBob` - Langzame, elegante beweging (4s)

### Bob Overlay
- `bobZoomIn` - Zoom in effect bij verschijnen
- `captionPulse` - Tekst fade-in

### Verdict
- `stampReveal` - Stempel effect voor "JA!"

### Confetti
- `gentleFall` - Subtielere vallende elementen

---

## Structuur

```
BonnetWeer/
├── index.html                 # Hoofdbestand (HTML + CSS + JS)
├── CNAME                      # Domain configuratie
├── images.jpg                 # Cameron Ancient tartan
├── images (1).jpg             # Clan badge
├── lochiel_hunting_muted-23675.jpg
├── ctrv-cme-m_cameron_of_erracht_modern_reiver_tartan-front-72dpi-rgb.webp
├── WhatsApp Video 2026-01-07 at 19.01.32.mp4  # Bob video
└── WhatsApp Image 2026-01-07 at 19.01.05.jpeg # Kameleon (niet gebruikt)
```

---

## Niet Gebruikt
- `WhatsApp Image 2026-01-07 at 19.01.05.jpeg` - Kameleon afbeelding (was eerst toegevoegd maar later verwijderd op verzoek)

---

## Website
- **URL**: https://tijdvoorbonnet.nl
- **GitHub**: https://github.com/Boewubbo/Tijdvoorbonnet
