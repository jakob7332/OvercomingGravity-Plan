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

## Mehrere Nutzer

Oben rechts auf den Namen tippen → **Nutzer**. Dort legst du weitere Nutzer an (z. B. „Bruder“), wechselst zwischen ihnen, benennst um oder löschst.

- Jeder Nutzer hat eigenen Plan, eigene Stufen, Max-Werte, Einheiten und ein eigenes laufendes Training.
- Ein neuer Nutzer landet direkt im Reiter **Stand & Max**: Ziele mit den Schaltern wählen, Stufen einstellen, Max eintragen (oder leer lassen → Testsatz).
- Empfehlung aus dem Buch (S. 49–50, 65): Einsteiger 2 Drück- und 2 Zugübungen, dazu 1–2 für die Beine, 1–3 Skills. Die App zeigt an, ob die Auswahl passt.
- Sync: Jeder Nutzer bekommt eine eigene Datei im verbundenen Gist (`calisthenics-data-<name>.json`). Der Token gilt für alle Nutzer auf diesem Gerät.
- Eigenes Handy: Wer die App auf seinem eigenen Gerät nutzt, öffnet einfach dieselbe Adresse – die Daten dort sind automatisch getrennt. Für Sync braucht er dann einen eigenen Token (und bekommt seinen eigenen Gist).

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
  - **Timer, Pausen & Töne** (auch über „⚙ Timer, Pausen & Töne“ unter „Heute“):
    - Pausen für Paar, einzelne Kraftübung, Skill und Abschluss in 15-s-Schritten.
    - Automatisch weiter nach der Pause: an oder aus.
    - Vorlauf vor der Stoppuhr: aus, 3, 5 oder 10 s.
    - Automatisch stoppen an der Obergrenze.
    - Töne an oder aus, Lautstärke, Klang (Glocke, Piep oder Holz), Countdown 3-2-1 und Vibration. Mit den Testknöpfen hörst du Start-, End- und Ziel-Ton.
    - Start-Ton (steigend) = es geht los. End-Ton (fallend) = Zeit vorbei. Ziel-Ton = Unter- bzw. Obergrenze erreicht.
    - Am iPhone: Stummschalter aus, sonst bleibt es still. Vibration unterstützt Safari am iPhone nicht.

**Trainingsmodus**
- Jeder Satz zeigt das Übungsbild, „Satz x von y“ und das Ziel groß in der Mitte. Darunter siehst du, was als Nächstes kommt.
- **Wiederholungen** stellst du mit − und + ein oder tippst die Zahl direkt ins Feld.
- **Halteübungen:** Start drücken, dann bleiben 5 s Zeit, um in Position zu gehen. Die letzten 3 s piepen, danach läuft die Zeit. Bei Unter- und Obergrenze piept es noch einmal. Mit „Sofort starten“ überspringst du den Vorlauf. Den Wert kannst du danach mit − und + ändern oder direkt eintippen.
- **Pausenring** mit „−15 s“, „+15 s“ und „Überspringen“. Bei 3-2-1 piept es, danach kommt der Start-Ton und es geht automatisch weiter. Ohne „Automatisch weiter“ zählt die Pause als Überzeit weiter, bis du „Weiter“ drückst.
- **⚙ im Training** öffnet Timer, Pausen und Töne, ohne das Training zu verlassen.
- Der Bildschirm bleibt an.
- **‹ Pause** unterbricht das Training. Unter „Heute“ setzt du es fort.
- **Auswertung** am Ende:
  - alle Sätze mit dem neuen Max aus einem Testsatz,
  - erreichte Aufstiegsziele mit dem Button „Nächste Stufe“,
  - Hinweise auf Stagnation.

Die Übungsbilder sind eigene Zeichnungen, die direkt in der App erzeugt werden; es gibt keine zusätzlichen Bilddateien. Bei Bewegungsübungen (Pullups, Dips, Pushups, Rows, HSPU, Beine, Ab Wheel …) läuft im Detailfenster, im Reiter „Übungen“ und im Trainingsmodus eine kurze Animation der Bewegung; in den kleinen Vorschaubildern zeigt eine blasse Figur die Startposition. Statische Übungen bleiben Standbilder. Mit „Bewegung reduzieren“ in den Systemeinstellungen bleibt alles still. Die Ausführungstexte fassen Anhang B des Buchs in eigenen Worten zusammen. Abbildungen und längere Textpassagen aus dem Buch sind nicht enthalten, weil die App öffentlich auf GitHub Pages liegt.
