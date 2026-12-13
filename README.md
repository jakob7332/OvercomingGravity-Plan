# OG-Plan – Calisthenics nach *Overcoming Gravity*

Eine Trainings-Web-App für iPhone, iPad und Android. Sie besteht aus vier Dateien, braucht keine Build-Tools und läuft offline.
Übungen, Stufen und Zahlen stammen aus Steven Low, *Overcoming Gravity* (1. Auflage). Wo das Buch nichts vorgibt, steht in der App das Schild **„Annahme“**.

| Datei | Zweck |
|---|---|
| `index.html` | die ganze App (HTML, CSS, JS) |
| `sw.js` | Offline-Cache, nur für die eigenen Dateien |
| `manifest.webmanifest` | Name und Icon für den Home-Bildschirm |
| `icon.png` | App-Icon |

---

## 1. Repository anlegen

1. Auf <https://github.com> anmelden und oben rechts **+ → New repository** wählen.
2. Einen Namen eingeben, z. B. `og-plan`.
3. **Public** wählen. GitHub Pages ist im kostenlosen Konto nur für öffentliche Repositories verfügbar. Öffentlich ist dabei nur der App-Code. Deine Trainingsdaten liegen nicht im Repository (siehe Schritt 4).
4. **Create repository** antippen.

## 2. Dateien hochladen

1. Im neuen Repository auf **Add file → Upload files** gehen.
2. Die Dateien `index.html`, `sw.js`, `manifest.webmanifest` und `icon.png` hineinziehen. Die README kannst du mitnehmen oder weglassen.
3. **Commit changes** antippen.

## 3. GitHub Pages aktivieren

1. Im Repository **Settings → Pages** öffnen.
2. Unter **Build and deployment → Source** die Option **Deploy from a branch** wählen.
3. Bei Branch **main** und Ordner **/ (root)** wählen, dann **Save**.
4. Nach etwa 1–2 Minuten erscheint oben die Adresse `https://DEIN-NAME.github.io/og-plan/`. Das ist deine App.

Ein Update spielst du ein, indem du die geänderte Datei erneut hochlädst. Die App holt sich die neue Version beim nächsten Öffnen mit Internet.

## 4. Token für den Sync erstellen

Die Daten werden über einen geheimen GitHub Gist zwischen deinen Geräten abgeglichen. Dafür brauchst du einen Token, der nur Gists bearbeiten darf.

1. Auf GitHub oben rechts auf dein Profilbild tippen und **Settings → Developer settings → Personal access tokens → Tokens (classic)** öffnen.
2. **Generate new token → Generate new token (classic)** wählen.
3. Bei **Note** einen Namen eintragen, z. B. „OG-Plan Sync“. Bei **Expiration** eine Laufzeit wählen, z. B. 1 Jahr.
4. Unter **Select scopes** nur **gist** anhaken, sonst nichts.
5. **Generate token** antippen und den Token (`ghp_…`) sofort kopieren, er wird nur einmal angezeigt.

Hinweise:
- Ein „geheimer“ Gist erscheint nicht in deinem Profil und nicht in der Suche. Wer aber die genaue Gist-Adresse kennt, kann ihn öffnen. Teile die Adresse also nicht.
- Der Token wird nur im Browser-Speicher des jeweiligen Geräts abgelegt. Er steht nicht im Gist und nicht im Export.

## 5. Auf jedem Gerät verbinden

1. Die App öffnen und den Reiter **Daten** wählen.
2. Den Token ins Feld eintragen und **Verbinden** antippen.
   - Das **erste Gerät** legt einen geheimen Gist mit der Datei `calisthenics-data.json` an.
   - **Jedes weitere Gerät** findet diesen Gist über deine Gist-Liste und führt die Daten zusammen.
3. Danach läuft der Abgleich automatisch:
   - beim Öffnen der App,
   - etwa 3 Sekunden nach jeder Änderung,
   - und wenn du die App verlässt oder wieder öffnest.

Mit **Jetzt abgleichen** kannst du ihn jederzeit von Hand auslösen.

Beim Zusammenführen geht nichts verloren:
- Einheiten beider Geräte werden über ihre ID vereint.
- Gelöschte Einheiten bekommen eine Löschmarke, damit sie nicht vom anderen Gerät zurückkommen.
- Bei Einstellungen und beim Stand einer Übung gilt jeweils die zuletzt geänderte Version.

## 6. Zum Home-Bildschirm hinzufügen

- **iPhone/iPad (Safari):** die App-Adresse öffnen, auf **Teilen** (Quadrat mit Pfeil) tippen, dann **Zum Home-Bildschirm** und **Hinzufügen**.
- **Android (Chrome):** Menü **⋮ → App installieren** bzw. **Zum Startbildschirm hinzufügen**.

Wichtig fürs iPhone: Die App vom Home-Bildschirm hat einen eigenen Speicher, getrennt von Safari. Verbinde den Sync also in der Home-Bildschirm-App. Hast du vorher in Safari trainiert und verbunden, kommen die Daten über den Sync mit.

---

## Bedienung in Kürze

Unten gibt es fünf Reiter:

- **Heute**
  - **Situation** wählen: normal, nach einer Pause (Woche 1 oder 2) oder Deload-Woche.
  - Darunter steht das berechnete Training mit Dauer, Anzahl der Übungen und Anzahl der Max-Tests.
  - Jede Übung ist eine kurze Zeile mit Bild, Stufe und Vorgabe. Antippen zeigt Details: großes Bild, Technik-Hinweis und Aufstiegsziel.
  - **▶ Training starten** öffnet den Trainingsmodus im Vollbild.
- **Stand** (Stand & Max)
  - Pro Übung die aktuelle Stufe einstellen und den Max eintragen.
  - Mit dem Schalter nimmst du eine Übung in den Plan oder heraus.
  - Ohne Max gibt es beim nächsten Training einen Testsatz.
- **Übungen**
  - **Ausführung:** Jede Übung mit allen Stufen. Zu jeder Stufe gibt es eine Skizze, den Ablauf, Technikpunkte (✓), häufige Fehler (✗), „Weiter, wenn …“ und die Buchseite. Mit „Als meine Stufe setzen“ übernimmst du eine Stufe direkt.
  - **Tabelle:** Progressionstabelle L1–L10 mit allen Übungen nebeneinander. Deine Stufe ist farbig, geschaffte Stufen sind grün. Antippen öffnet die Ausführung.
- **Verlauf**
  - Wochenraster der letzten 8 Wochen gegen das Soll von 3× pro Woche.
  - „Einheit ohne Trainingsmodus“ eintragen, Rückgängig.
  - Liste aller Einheiten.
- **Daten**
  - Sync verbinden.
  - **Für Claude exportieren**: Markdown zum Kopieren oder Herunterladen.
  - JSON-Backup speichern und laden. Laden führt die Daten zusammen.
  - Einstellungen, z. B. die Pausenzeiten.

**Trainingsmodus**
- Jeder Satz zeigt das Übungsbild, „Satz x von y“ und das Ziel groß in der Mitte. Darunter siehst du, was als Nächstes kommt.
- **Wiederholungen** stellst du mit − und + ein.
- **Halteübungen:** Start, dann Stopp. Bei Unter- und Obergrenze piept es. Den Wert kannst du danach korrigieren.
- **Pausenring** mit „+15 s“ und „Überspringen“. Bei 3-2-1 piept es, danach geht es automatisch weiter.
- Der Bildschirm bleibt an.
- **‹ Pause** unterbricht das Training. Unter „Heute“ setzt du es fort.
- **Auswertung** am Ende:
  - alle Sätze mit dem neuen Max aus einem Testsatz,
  - erreichte Aufstiegsziele mit dem Button „Nächste Stufe“,
  - Hinweise auf Stagnation.

Die Übungsbilder sind eigene Zeichnungen, die direkt in der App erzeugt werden; es gibt keine zusätzlichen Bilddateien. Bei Bewegungsübungen zeigt eine blasse Figur die Startposition und ein grüner Pfeil die Bewegung. Die Ausführungstexte fassen Anhang B des Buchs in eigenen Worten zusammen. Abbildungen und längere Textpassagen aus dem Buch sind nicht enthalten, weil die App öffentlich auf GitHub Pages liegt.

---

## Welche Werte aus dem Buch stammen und welche Annahmen sind

Seitenzahlen sind gedruckte Seiten der 1. Auflage.

### Aus dem Buch

| Bereich | Wert | Seite |
|---|---|---|
| Stufenleitern | Handstand, L-Sit/V-Sit, Elbow Lever, HSPU, Dips, Pushups, Planche, Pullups, Rows, Muscle-up, Back Lever, Front Lever, Plank/Ab Wheel inkl. Level | S. 41–44; Anhang B (z. B. S. 278–287, 334–339, 487–490, 493–494) |
| Handstand | Wall HS L1–4, Free HS L5 (das Chart auf S. 41 nennt Free HS schon bei L4; die App folgt Anhang B) | S. 278, 282 |
| Ablauf einer Einheit | Aufwärmen → Skill → Kraft → Abschluss (Beweglichkeit, Prehab) | S. 45–46, 60–62 |
| Aufwärmen | Handgelenke 30–45 s (15× je Richtung), Dislocates 30–45 s, Stütz 60–90 s gesamt, German Hang 3–4× höchstens ~15 s, 15–20 Burpees; insgesamt 5–15 min | S. 244–246 |
| Skillarbeit | nach Gefühl, aufhören wenn die Qualität sinkt; Konstanz statt Ausreißer | S. 247, 276 |
| Handstand Wand → frei | ab 15–20 s Balance zusätzlich freie Kick-ups, ab konstant >30 s nur noch frei | S. 279 |
| Übungsauswahl | 2 Drück- + 2 Zugübungen + Beine, 1–2 Ziele je Bereich | S. 49, 57, 73 |
| Frequenz | 3× pro Woche Ganzkörper (Mo/Mi/Fr); Anhang A: 2–4× | S. 55, 89, 248 |
| Wiederholungen | Bereich 3–8, 1–2 vor dem technischen Versagen; Beispiel Max 6 → 3×5; 3×5–10 mit 3–5 Sätzen | S. 70, 72–73, 248 |
| Isometrie-Tabelle | 8–12 s → 5–6 × 6–8 s · 13–18 s → 4–5 × 9–12 s · 19–25 s → 4–5 × 12–16 s · 26–33 s → 3–4 × 16–20 s | S. 74 |
| Exzentrik-Tabelle | 5–6 s → 4–5 × 3–4 s · 7–10 s → 4–5 × 5–6 s · 11–14 s → 3–4 × 7–9 s · 15–20 s → 3–4 × 9–12 s; für Anfänger nur bei Pullups und Dips | S. 75, 90 |
| Umrechnung | 1 Wdh. ≈ 2 s Halten ≈ 1 s exzentrisch | S. 76 |
| Pausen | 3–5 min, nie unter 3 min; als Paar aus Drück- und Zugübung halbiert (Standard in der App 2:30 statt 5:00, einzeln 4:00) | S. 78–79 |
| Supersätze | Paare Drücken ⇄ Ziehen abwechselnd, höchstens 2 Übungen pro Paar | S. 78–79 |
| Progression | +1 Wdh. pro Einheit; ab 3×8–10 nächste Stufe, wenn dort 3–4 saubere Wdh. gehen | S. 89 |
| Kompetenz | 3 Wdh. · 6 s statisch · 5–6 s Balance · 3×3 s exzentrisch | S. 35, 40 |
| Isometrie aufsteigen | ab etwa 25–30 s Haltezeit | S. 90 |
| Ab Wheel von den Knien | 3×10, dann nächste Stufe | S. 494 |
| Plank-Stufen | 25 s (L2), 60 s (L3), 1-Arm-1-Bein (L4) | S. 493 |
| Muscle-up-Voraussetzung | je 4–5 Pullups bis Brust zu den Ringen und tiefe Ring Dips | S. 475 |
| Kompression | 30 s Oberschenkelrückseite dehnen, dann 10 s halten, 5 Runden; am Ende der Einheit | S. 83–84 |
| Reverse Hyperextension | als Rückenübung ohne Gewichte | S. 84 |
| Max-Test | am freien Tag oder zu Beginn der Woche; Ablauf: aufwärmen → 5–8 Wdh. leichtere Stufe → kurz die Teststufe → 3–4 min Pause → Test | S. 89, 104 |
| Plateau | eine Woche ohne Fortschritt → Zyklus beenden | S. 90 |
| Zykluslänge | 4–8 Wochen, danach Deload | S. 68, 90 |
| Hierarchie der Progression | nächste Stufe → +1 Wdh. pro Einheit → alle 2 Einheiten → Leicht/Schwer → alle 3 Einheiten → DUP | S. 273 |
| Deload | 1–2 Einheiten, je eine Drück-, Zug- und Beinübung mit 1–2 Sätzen; Skill und Prehab bleiben; Max-Test am Ende der Woche | S. 103–104 |
| Dehn-Ziele | Brust zu den Knien im Pike, Brust zum Boden im Straddle | S. 58, 90 |

### Eigene Annahmen (in der App mit „Annahme“ markiert)

| Bereich | Annahme | Grund |
|---|---|---|
| Arbeitswiederholungen | Max − 1, begrenzt auf 3–10, 3 Sätze | abgeleitet aus dem Beispiel S. 73; das Buch gibt einen Bereich, keine Formel |
| Sätze bei Tabellen-Bereichen | jeweils die untere Satzzahl des Buch-Bereichs | das Buch nennt Bereiche wie „4–5“ |
| Max unter Tabelle | Isometrie < 8 s: 6 × 60–70 % des Max · Exzentrik < 5 s: 4 × knapp unter dem Max (+ Hinweis „vorige Stufe“) | die Tabellen beginnen erst bei 8 s bzw. 5 s |
| Balance-Skills (Handstand, Elbow Lever) | 5 Versuche, Untergrenze 60 % des Max (mind. 5 s), Obergrenze 30 s, Pause 60 s; bester Versuch wird neuer Max | das Buch sagt nur „nach Gefühl“ |
| Aufstieg bei Balance-Skills über Wall HS hinaus | alle Versuche ≥ 30 s | im Buch nur für Wand → frei (S. 279) |
| Aufstieg aus der Exzentrik | Max-Exzentrik ≥ 15 s → nächste Stufe testen | Kompetenz S. 35 ist angegeben, eine Schwelle für den Wechsel nicht |
| Isometrie/Exzentrik: Max erneut testen | wenn alle Sätze die Obergrenze erreichen, startet das nächste Training mit einem Testsatz | das Buch sagt „wöchentlich testen“ (S. 89) ohne Auslöser |
| Plank | 3 Sätze à 60–70 % des Max | das Buch nennt nur die Stufenzeiten |
| Beine | gesamte Leiter: Kniebeuge → Split Squat → Bulgarian Split Squat → Pistol assistiert → Pistol, mit denselben Regeln wie Drücken/Ziehen | das Buch behandelt Beine nicht (S. 50) |
| Reverse Hyperextension | 2 × 15 | nur die Übung ist im Buch genannt; hohe Wdh. für die Gelenke (S. 70) |
| Dehnen am Ende | 2 min Pike + Straddle | Ziel aus dem Buch, Dauer nicht |
| Pausen Skill/Abschluss | 60 s | im Buch nicht angegeben |
| Wiedereinstieg Woche 1 | halbe Sätze, 2 Wdh. weniger, Haltezeiten 70 % | das Buch hat kein Wiedereinstieg-Protokoll; Anlehnung an „halbes Volumen“ beim Deload (S. 103) |
| Wiedereinstieg Woche 2 | volle Sätze, 1 Wdh. weniger, Haltezeiten 85 % | wie oben |
| Hinweis „Wiedereinstieg“ | ab 7 Tagen Pause | eigene Schwelle |
| Stagnation pro Übung | 3 Einheiten in Folge ohne neuen Bestwert | Buch: „eine Woche“ (S. 90) = 3 Einheiten bei 3× pro Woche |
| Steigern nur im Modus Normal | im Wiedereinstieg und Deload wird das Ziel nicht erhöht | eigene Festlegung |
