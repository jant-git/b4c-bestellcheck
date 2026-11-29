warum# Prompt für Opus 5.5: Operations- und Governance-Konzept mit Vortrag

Du startest im Repo-Hauptordner `daeng-hs26-gcp`. Alle Dateien dieser Aufgabe liegen im Unterordner `kleinklasse-automation/`. Pfade in diesem Prompt sind deshalb immer ab dem Repo-Hauptordner angegeben. Lies und ändere nur Dateien unter `kleinklasse-automation/`. Antworte auf Deutsch, sprich mich mit du an.

## 1 Ausgangslage

B4C ist eine fiktive Kleinklasse. Der Bestell-Check-Prototyp läuft auf Google Cloud (Projekt `b4c-bestellcheck-hs26`, Region `europe-west6`) mit synthetischen Daten. Er beantwortet jeden Montag: «Wie viel soll ich pro Snack bestellen, und gibt es ein Warnsignal?»

In den letzten Wochen wurden dbt, 14 Prüfungen, Zeitplan und Alarm ergänzt (SW11). Diese Woche kommt ein Governance-Auftrag. Er baut auf dem bestehenden Prototyp auf und ändert ihn nicht.

## 2 Auftrag dieser Woche (Originaltext)

Deliverable: **Operations- und Governance-Konzept mit Monitoring und Verantwortlichkeiten.**

Aufgaben:
1. Erstellung eines Operating Model für das eigene Datenprodukt.
2. Definition von Rollen und Verantwortlichkeiten mit einer RACI-Matrix.
3. Festlegung von Aktualisierungsrhythmus, Qualitätskontrollen, Schwellenwerten, Monitoring und Eskalationswegen.
4. Erstellen eines rollenbasierten Zugriffs- und Datenschutzkonzepts.
5. Durchführung eines Failure Mode Review oder Red-Team-Reviews durch ein anderes Team.
6. Dokumentation von Gegenmassnahmen, Fallback und menschlicher Verantwortung.

Zusätzlich brauche ich die **Präsentationsvorbereitung** für den Vortrag.

## 3 Was du liest

Lies zuerst, in dieser Reihenfolge:
1. `kleinklasse-automation/unterlagen/episode22_bi_ai_governance_kontext.md`: fachlicher Rahmen. Abschnitt 12 ist eine Ableitung und nicht aus den Folien. Prüfe ihn gegen den Auftrag oben.
2. `kleinklasse-automation/04-data-engineering.md`: Rhythmus, Q01–Q14, FEHLER/WARNUNG, Schranke, Alarm, Rohdaten-Kopie, Rollenkästen.
3. `kleinklasse-automation/03-risiken.md`: R01–R17 mit Erkennung und Gegenmassnahme, Tabelle der Rückfalloptionen.
4. `kleinklasse-automation/02-konzept.md`: IAM-Konten, Region, `freigabe_protokoll`, Sprachmodell als Ausblick.
5. `kleinklasse-automation/01-automation-decision.md`: Entscheidungsrechte, Stufenleiter (Ladder).
6. `kleinklasse-automation/README.md` und `kleinklasse-automation/PRAESENTATION.md`: nur als **Faktenquelle**. Beide werden überschrieben (siehe Abschnitt 4). Notiere dir vorher, welche Zahlen und Nachweise du daraus brauchst.

Nur bei Bedarf: `kleinklasse-automation/SHOWCASE.md`, `kleinklasse-automation/NUTZUNG.md`, `kleinklasse-automation/prototyp/` und die PDFs in `kleinklasse-automation/unterlagen/`.

Lies den Ordner `referenz/` im Repo-Hauptordner nicht. Die `CLAUDE.md` im Repo verbietet es ohne ausdrückliche Anweisung. Beachte auch die übrigen Regeln dieser `CLAUDE.md`, vor allem: kein Befehl, der in Google Cloud etwas erstellt, ändert oder löscht.

## 4 Was du erstellst

1. **`kleinklasse-automation/05-governance.md` (neu).** Das Konzept. Eine Überschrift je Auftragspunkt (1–6). Aufbau und Tonfall wie `kleinklasse-automation/04-data-engineering.md`: kurz, ohne Jargon, Tabellen, Begriffe in einem Satz.
2. **`kleinklasse-automation/PRAESENTATION.md` (von Grund auf neu).** Vortrag über das Governance-Konzept. Die alte Struktur (SW10/SW11, Bestell-Check-Demo) wird nicht übernommen. Übernimm nur Fakten, die zum Governance-Thema passen.
   - **Zeitrahmen:** höchstens 10 Minuten bei 120 Wörtern pro Minute, also **höchstens 1200 gesprochene Wörter** insgesamt. Schreibe den Sprechtext ausgeschrieben, pro Abschnitt mit Wortzahl und Minuten, und am Ende die Summe. Liegt sie über 1200, kürze.
   - **Sprecher:** Das Team hat 5 Mitglieder, verteilt auf die vier Rollen aus der Präsentation der Woche 11: Projektleitung, Domänenexpertise, Data Engineering, Analyse/BI (siehe Folienplan in der alten `kleinklasse-automation/PRAESENTATION.md`, Teil 0). Eine Rolle ist doppelt besetzt (siehe Abschnitt 7: lege es selbst als Annahme fest). Teile die Abschnitte so auf, dass jede der 5 Personen etwa gleich lang spricht (ca. 240 Wörter, 2 Minuten) und jede Rolle zu ihrem Fachgebiet spricht. Bezeichne die Sprecher als «Person 1 bis 5 (Rolle)», nicht mit Namen.
   - **Aufbau je Abschnitt:** Titel, Sprecher, Inhalt in Stichpunkten (was auf der Folie steht), Quelle (Datei und Abschnitt), ausgeschriebener Sprechtext, Wortzahl.
   - **Zusätzlich** am Ende: 5–6 erwartbare Fragen mit kurzer Antwort (nicht in die 1200 Wörter eingerechnet).
   - **Keine Demo.** Zeige höchstens Dateien oder Tabellen, die schon existieren, und nur in Stichpunkten.
3. **`kleinklasse-automation/README.md` (angepasst).** Einstieg auf die neue Woche ausrichten: Verweis auf `kleinklasse-automation/05-governance.md` und die neue Präsentation, Dateibaum korrekt, bewusst Weggelassenes aktuell.

Lege vor dem Überschreiben nichts an anderer Stelle ab. Die alten Fassungen liegen im Git-Verlauf. Ändere keine anderen Dateien.

## 5 Inhaltliche Vorgaben

- **Operating Model:** entlang des Kontrollzyklus Define / Approve / Monitor / Respond. Je Phase nennst du Verantwortliche und die Artefakte, die es schon gibt (Datei, Tabelle, Prüfung).
- **RACI-Matrix:** Zeilen sind Aktivitäten (KPI-Definition, Pipeline-Änderung, Zugriffsfreigabe, Bestellfreigabe, Schwellenänderung, Incident-Eskalation, Löschung alter Rohdaten). Spalten sind die Rollen aus dem Projekt: Inhaber, Stellvertretung, Projektleitung, Domänenexpertise, Data Engineering, Analyse/BI. Pro Zeile **genau ein A**. Trenne fachliche Verantwortung, Umsetzung und unabhängige Kontrolle. Eine Rolle, die es im Projekt nicht gibt (z. B. «Risk/Compliance»), schreibst du als **Vorschlag** und nennst, wer sie übernimmt.
- **Rhythmus, Qualität, Schwellen, Monitoring, Eskalation:** Nimm die Fakten aus `kleinklasse-automation/04-data-engineering.md` und `kleinklasse-automation/03-risiken.md`. Ergänze, **wer** eine Schwelle festlegt und **wer** bei einer Verletzung entscheidet, mit Eskalationsstufen in Rollen. Die Schwellen sind laut R08 nur Annahmen und müssen mit dem Inhaber bestätigt werden. Schreib das so hin.
- **Zugriff und Datenschutz:** Rollen auf die vorhandenen IAM-Konten und Rechte beziehen (`b4c-job-sa`, `b4c-workflow-sa`, Rolle Workflows Invoker, Schreibrecht auf den Bucket). Least Privilege. Auditierbarkeit durch `freigabe_protokoll` und `roh_*` mit `lauf_id`. Datenstandort `europe-west6`.
  - Die Daten sind synthetisch und enthalten keine Personendaten. Die einzige personenbezogene Spur ist das Konto in `freigabe_protokoll`.
  - DSG und DSGVO ordnest du knapp ein: heute nicht einschlägig, im Echtbetrieb relevant. Den CLOUD Act ordnest du sachlich ein (US-Anbieter, Region, Art der Daten), ohne zu dramatisieren.
  - Policy Tags, Row-Level Security und Pseudonymisierung nur als Betriebsausbau beschreiben, nie als gebaut.
- **Failure Mode Review:** Leite die Failure Modes aus `kleinklasse-automation/03-risiken.md` ab (R01–R17), nicht neu erfunden. Prüfraster: fünf Säulen (Ownership, Policies, Quality & Trust, Transparency, Compliance) und die drei Transparenzfragen (Lineage, Explainability, Auditability).
  - **Wir haben kein Review-Team. Du führst das Review selbst als Red-Team-Review durch**, in der Rolle eines unabhängigen, kritischen Teams, das das Konzept nicht geschrieben hat. Gehe es Zeile für Zeile an: Prüfe `05-governance.md` und die vorhandenen Dateien entlang der fünf Säulen und der drei Transparenzfragen, suche Lücken, falsche Annahmen und Widersprüche (z. B. Schwellen ohne Owner, Rolle nur als Angabe, Rohdaten ohne Löschregel, zwei Fassungen der Bereinigung).
  - **Kennzeichne es wahrheitsgemäss:** Überschrift «KI-gestütztes Red-Team-Review (simuliert)». Ein Satz am Anfang: Das Review wurde mit Hilfe von KI in der Rolle eines externen Teams durchgeführt und stammt nicht von einem realen anderen Team. Erfinde keine Personen, kein Team, kein Datum, kein Gespräch und keine Rückmeldung eines realen Teams. Das Review darf nicht als Review durch ein echtes Team erscheinen.
  - **Umfang:** Das Review muss nicht ausführlich sein. 5–8 Befunde genügen, ein Satz Fazit.
  - **Durchsicht durch eine Person:** Setze unter die Befundtabelle die Zeile «Durchgesehen von: ______ (Person/Rolle), Datum: ______» als leere Zeile. Das Team trägt dort nur ein, wer die Befunde wirklich gelesen und bestätigt oder geändert hat. Schreibe selbst keinen Namen hinein.
  - **Ergebnis des Reviews:** Tabelle mit Befund, Schwere (hoch/mittel/tief), betroffene Datei oder Regel, Gegenmassnahme, zuständige Rolle und Status (✓ umgesetzt / ○ offen). Jeder Befund muss sich aus dem Ordnerinhalt belegen lassen. Gib realistisch auch Befunde an, die das Konzept schwächen. Ein Review ohne Kritik wäre unglaubwürdig.
  - **Umsetzung der Befunde:** Befunde, die nur Text betreffen, arbeitest du im Konzept ein. Alles, was Cloud-Änderungen braucht, bleibt ○ offen.
- **Gegenmassnahmen, Fallback, menschliche Verantwortung:** Pro Failure Mode Gegenmassnahme, Fallback und die Person oder Rolle mit Übersteuerungs- oder Stopp-Recht. Nutze die Rückfalltabelle in `kleinklasse-automation/03-risiken.md`.
- **Offene Governance-Entscheidung:** Benenne genau eine (Kandidaten: R08 Schwellen, R13 Bestellformel) und begründe, warum sie heute einen verantwortbaren Einsatz verhindert.
- **KI:** Das Projekt hat kein ML-Modell. Model Owner und Drift sind nicht anwendbar. AI Governance erscheint nur als Ausblick («Das Modell liest, die Regel entscheidet», `kleinklasse-automation/02-konzept.md` Abschnitt 8). Wenn überhaupt ein Sprachmodell, dann nur `gemini-3.8-flash` über die BigQuery-Verbindung `vertex-ai`.

## 6 Regeln

- **Nur Ordnerinhalt.** Jede Zahl, jede Regel und jedes Artefakt muss auf eine Datei im Ordner `kleinklasse-automation/` zurückgehen. Was dort nicht steht, schreibst du als «offen» oder «Vorschlag». Nichts erfinden.
- **Gebaut und geplant trennen.** Markiere im Konzept jeden Punkt als ✓ gebaut und nachgewiesen oder ○ Vorschlag/offen, wie in `kleinklasse-automation/03-risiken.md`.
- **Rechtliches vorsichtig.** Zitiere DSG, DSGVO, CLOUD Act und AI Act nur so, wie sie im Kontextfile stehen, und kennzeichne sie als nicht selbst geprüft.
- **Klein halten.** Kein neuer Dienst, keine neuen Konten. Ziel: Bachelor-Niveau, ohne Jargon, jeder Fachbegriff in einem Satz erklärt.
- **Keine Cloud-Befehle.** Du änderst nichts in Google Cloud. Brauchst du eine Information daraus, frag mich.
- **Umfang:** `kleinklasse-automation/05-governance.md` höchstens etwa 10 Seiten. Vortrag höchstens 1200 gesprochene Wörter (10 Minuten × 120 Wörter). Nur Markdown, keine Folien. Es gibt keine weiteren Format-Vorgaben.
- **Selbstkontrolle am Ende:** Hake die Checkliste in Abschnitt 12 des Kontextfiles ab und nenne, was offen bleibt.

## 7 Offene Punkte, die ich dir mitgebe

- Review-Team: Es gibt keins. Das Review simulierst du (siehe Abschnitt 5, Failure Mode Review).
- Vortrag: höchstens 10 Minuten bei 120 Wörtern pro Minute. Keine Vorgaben zu Format. Der Termin ist für dich unwichtig.
- Team: 5 Personen auf die vier Rollen aus Woche 11 (Projektleitung, Domänenexpertise, Data Engineering, Analyse/BI). Welche Rolle doppelt besetzt ist, ist unbekannt. Lege es selbst fest: Projektleitung doppelt, falls nichts dagegen spricht, und schreibe das als Annahme dazu.
- Bewertungskriterien: nur der Auftragstext oben, keine weiteren bekannt.
- **Arbeite selbstständig.** Frage nicht nach. Triff vernünftige Annahmen, schreibe sie im Bericht am Ende auf und markiere sie im Konzept als Annahme.
- **KI-Einsatz:** Schreibe in `05-governance.md` und `PRAESENTATION.md` je einen kurzen Satz, dass die Dokumente mit Hilfe von KI erstellt und vom Team geprüft werden sollen. Lass die Rolle der KI nicht weg, verstecke sie aber auch nicht in langen Erklärungen.

## 8 Reihenfolge

1. Dateien lesen.
2. `kleinklasse-automation/05-governance.md` schreiben, inklusive RACI und Konzeptteilen 1–4 und 6.
3. Das simulierte Red-Team-Review (Auftragspunkt 5) über das Konzept laufen lassen und die Befunde einarbeiten.
4. `kleinklasse-automation/PRAESENTATION.md` neu schreiben. Das Review ist ein eigener Abschnitt im Vortrag und wird als KI-gestützt benannt.
5. `kleinklasse-automation/README.md` anpassen.
6. Kurzer Bericht: was neu ist, was offen bleibt, welche Zahlen du aus den alten Fassungen übernommen hast, und die Wortzahl des Vortrags.
