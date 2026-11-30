# Kleinklasse Automation · B4C Bestell-Check mit Freigabe

> **Leitfrage:** «Wie viel soll ich pro Snack bestellen, und gibt es ein Warnsignal?»
> Q-01 (Rang 1): Reicht die Ware bis Störungsende? → **Warnsignal**, Reserve erhöhen (S6)
> Q-02 (Rang 2): Wie viel fehlt bis zum Soll? → **Menge** (S2, S3)
> **Alle Daten sind synthetisch** (MVP SW09, Startwert 8). Gezeigt wird der Ablauf, nicht der Nutzen.

## Diese Woche: Kapitel 1 + 2 auf B4C

**Auftrag:** Kapitel 1 und 2 der GCP-Lektionen (mit Exkurs dbt) auf dem eigenen Projekt umsetzen. Kapitel 3–5 sind optional und bewusst weggelassen. In Google Cloud kam nichts dazu: Alle Bausteine laufen seit SW11.

- **Abgleich und Nachweis:** [`06-kapitel-1-2.md`](06-kapitel-1-2.md): Kapitel 1 und 2 Baustein für Baustein neben B4C, die dbt-Begriffe am eigenen Projekt, warum kein Dataplex-Scan, Ablauf der Präsentation.
- **Folien (Präsentation 02.12.2026):** [`praesentation/B4C Kapitel 1+2 2026-12-02.pptx`](praesentation/): 9 Folien und 2 im Anhang, gleicher Stil wie Governance. Sie stellen unser Projekt entlang der Daten vor, die Abweichungen vom Kurs stehen gebündelt auf einer Folie. Sprechtext in den Notizen (zusammen etwa 6½ Minuten).
- **Begleitskript fürs Team:** [`praesentation/B4C Kapitel 1+2 Begleitskript 2026-12-02.pdf`](praesentation/): 4 A4-Seiten, kurze Einführung ins Thema, jede Folie mit Erklärung, mögliche Fragen mit Antworten. Ergänzung zur Präsentation, nicht zum Vorlesen.
- **Nachweis:** Am 30.11.2026 um 07:30 hat der Zeitplan den Lauf `3f7f55d7…` zum ersten Mal von selbst gestartet: 0 FEHLER, gleicher Entwurf wie die Läufe davor.

## Governance (29.11.2026)

**Auftrag:** Operations- und Governance-Konzept mit Monitoring und Verantwortlichkeiten (Episode 22, BI & AI Governance). Das Konzept baut auf dem Prototyp auf. In Google Cloud kamen am 29.11.2026 nur drei kleine Änderungen dazu: die Hinweis-Mail «Freigabe nötig», ein klarerer Alarmtext und Schreibrecht der Programme nur noch auf dem Dataset.

- **Konzept:** [`05-governance.md`](05-governance.md): Operating Model, RACI, Rhythmus und Schwellen mit Zuständigen, Eskalation, Zugriff und Datenschutz, KI-gestütztes Red-Team-Review (simuliert), Fallback und menschliche Verantwortung.
- **Folien:** [`praesentation/B4C Governance 2026-11-29.pptx`](praesentation/): gleicher Stil wie SW11, Sprechtext in den Notizen.
- **Vortrag:** [`PRAESENTATION.md`](PRAESENTATION.md): 5 Abschnitte für 5 Personen, ausgeschriebener Sprechtext, 1138 Wörter (etwa 9.5 Minuten), Fragen und Antworten.
- **Entscheide vom 29.11.2026:** Das Team hat in der Rolle des (fiktiven) Inhabers Schwellen, Obergrenze und Fristen vorläufig bestätigt und die Stellvertretung festgelegt (05 §0.2).
- **Offene Governance-Entscheidung:** die Bestellformel (R13), bewusst offen. Sie verhindert heute einen verantwortbaren Einsatz (05 §6.3).
- **Mit KI erstellt:** Konzept, Review und Vortrag sind mit Hilfe von KI entstanden und sollen vom Team geprüft werden. Das Review stammt nicht von einem realen anderen Team.

## Wer liest was

| Du willst … | Datei |
|---|---|
| **den Vortrag halten** | [`praesentation/`](praesentation/) (Folien) und [`PRAESENTATION.md`](PRAESENTATION.md): Besetzung, Sprechtext pro Person, Wortzahl, Fragen |
| **das Governance-Konzept verstehen** | [`05-governance.md`](05-governance.md): wer entscheidet, kontrolliert, überwacht, eingreift; Befunde des Reviews; was offen ist |
| **verstehen, was entschieden wurde** | [`01-automation-decision.md`](01-automation-decision.md): Entscheidung, Ladder, Bedingungen für höher und Rückfall |
| **den Ablauf im Detail** | [`02-konzept.md`](02-konzept.md): Diagramm, Eingaben IR-01–07, Regeln, Dienste, Freigaben, Eskalationen |
| **die Risiken** | [`03-risiken.md`](03-risiken.md): 17 Risiken mit Erkennung, Gegenmassnahme, Rückfall |
| **die Data-Engineering-Ergänzung (SW11)** | [`04-data-engineering.md`](04-data-engineering.md): dbt, 14 Prüfungen, Zeitplan, Alarm, Nachweis, Kästen pro Rolle |
| **Kapitel 1 + 2 neben B4C sehen** | [`06-kapitel-1-2.md`](06-kapitel-1-2.md): Abgleich, dbt-Begriffe, Dataplex-Begründung, Nachweis 30.11. |
| **den Prototyp vorführen** | [`SHOWCASE.md`](SHOWCASE.md): Lauf starten, Entwurf ansehen, freigeben |
| **den Prototyp selbst nutzen** | [`NUTZUNG.md`](NUTZUNG.md): Konsole, Lauf starten, freigeben, ausprobieren |
| **in Google Cloud aufbauen oder aufräumen** | [`prototyp/ANLEITUNG.md`](prototyp/ANLEITUNG.md) (nur wer das Projekt verwaltet) |

## Ergebnis in drei Sätzen
Der Bestell-Check **rechnet und warnt automatisch**, **bereitet** Reserve und Bestellmenge **vor** und **bestellt nie selbst**.
Jede Menge gibt der Inhaber frei, sonst nach einer Frist die Stellvertretung. Antwortet niemand, wird nichts bestellt.
Verantwortet wird das Produkt vom Inhaber (A in 6 von 7 RACI-Zeilen). Verantwortbar einsetzbar ist es erst, wenn er die Bestellformel entschieden und die Schwellen mit echten Daten bestätigt hat.

## Ordner

```
kleinklasse-automation/
├── README.md                    ← du bist hier
├── PRAESENTATION.md             Vortrag Governance: Besetzung, Sprechtext, Wortzahl, Fragen
├── praesentation/               Folien Governance (29.11.) und Kapitel 1+2 (02.12.), Sprechtext in den Notizen;
│                                folien-kapitel-1-2.js erzeugt das Deck Kapitel 1+2 (Anleitung im Kopf der Datei)
├── 05-governance.md             Governance-Konzept: Operating Model, RACI, Monitoring, Zugriff, Review, Fallback
├── 01-automation-decision.md    Deliverable 1: Automation Decision
├── 02-konzept.md                Deliverable 2: Workflow-Konzept
├── 03-risiken.md                Deliverable 3: Fehlentscheidungen, Missbrauch, Rückfall
├── 04-data-engineering.md       SW11: Transformation, Prüfungen, Wiederholbarkeit (für alle Rollen)
├── 06-kapitel-1-2.md            Kapitel 1 + 2 neben B4C: Abgleich, dbt-Begriffe, kein Dataplex, Nachweis 30.11.
├── NUTZUNG.md                   Anleitung für das Team
├── SHOWCASE.md                  Vorführen: Lauf starten, freigeben, Ergebnis zeigen
├── prototyp/                    Deliverable 4: Mini-Prototyp auf Google Cloud
│   ├── ANLEITUNG.md             Aufbau, Zugang, Testlauf, Zeitplan, Alarm, Aufräumen (Befehle)
│   ├── workflow.yaml            Google Workflows: laden, transformieren, Schranke, Freigabe, Fristen, Eskalation
│   ├── job/                     Cloud-Run-Job (Python + dbt): laden, transformieren, entwurf, freigabe
│   │   ├── transform/           dbt-Projekt: Stufe 1 stg_*, Stufe 2 Sternschema, Prüfungen Q01–Q14
│   │   ├── regeln.py            alle Regeln und Schwellen (S1–S6, Ampel, Obergrenze, Freigabe)
│   │   ├── qualitaet.py         Ergebnisse der dbt-Prüfungen → qualitaet_lauf
│   │   ├── bereinigen.py        Bereinigung R1–R5 in Python, nur noch für den lokalen Lauf
│   │   └── main.py, Dockerfile, requirements.txt
│   ├── freigeben.py             menschliche Freigabe (Inhaber / Stellvertretung)
│   ├── abfragen.sql             12 Abfragen in BigQuery (10–12: Auswertung für die Governance)
│   ├── daten/                   5 synthetische CSV (Kopie aus dem MVP SW09)
│   ├── test_regeln.py           10 Tests · lokal_lauf.py: Lauf ohne Cloud
│   └── alarm-*.yaml             Alarme: Fehlschlag (SW11) und Hinweis «Freigabe nötig» (29.11.), beide angelegt
└── unterlagen/                  Mission Brief, Anforderungskatalog (PDF), Modell v5,
                                 Kontext Episode 22 (Governance), Arbeitsauftrag dieser Woche
```

Jede Regel aus dem Konzept steht in `prototyp/job/regeln.py`, jede Stufe der Ladder ist ein Schritt in `prototyp/workflow.yaml` (Tabelle in 02-konzept.md, Abschnitt 9).

## Was in Google Cloud läuft
Projekt `b4c-bestellcheck-hs26`, Region Zürich (`europe-west6`), Education-Guthaben:
- Bucket `b4c-bestellcheck-hs26-daten` (5 CSV)
- BigQuery-Dataset `b4c_bestellcheck`: Rohdaten-Kopie pro Lauf (`roh_*`), Stufe 1 (`stg_*`), Sternschema (2 Dimensionen, 5 Faktentabellen), Prüfungen, Entwurf und Protokoll
- Cloud-Run-Job `b4c-wochenlauf` (Python und dbt)
- Workflow `b4c-bestellcheck`
- Cloud Scheduler `b4c-montag`, Montag 07:30
- Alarmrichtlinien `b4c-bestellcheck fehlgeschlagen` (SW11) und `b4c-bestellcheck Freigabe oder Eskalation` (29.11.), ein E-Mail-Kanal
- Service-Accounts `b4c-job-sa` und `b4c-workflow-sa`, Schreibrecht seit 29.11. nur auf dem Dataset; Rechte und Bewertung in [`05-governance.md`](05-governance.md) §4.1

**Nachweise:** Freigabe und Eskalation (SW10, 14.11.2026) mit den Läufen `7a261da2…` (niemand gibt frei → nichts bestellt) und `9acdbe36…` (Inhaber gibt frei, Konto protokolliert). Prüfungen, Schranke, Alarm und Zeitplan (SW11, 23.11.2026) in [`04-data-engineering.md`](04-data-engineering.md) §6. Erster Lauf, den der Zeitplan von selbst gestartet hat (30.11.2026, `3f7f55d7…`), in [`06-kapitel-1-2.md`](06-kapitel-1-2.md) §7.

## Befunde
**Zur Vorleistung (MVP SW09):**
1. Die **Entscheidregel** des Briefs fehlte im Code; S6 wurde immer angewendet. Jetzt geprüft, Ergebnis: «zu wenig Fälle».
2. **Q-01 war nicht beantwortet** (keine Reichweite nach IR-02). Jetzt: Reichweite neben dem Ziel 1.5. Am 16.11. reicht sie bei allen vier Produkten nicht (0.9–1.2 Wochen).
3. **Blick in die Zukunft:** S4, S5 und S1 nahmen Daten nach dem Stichtag mit. Korrigiert: Am 16.11. sind S4 und S5 ruhig.
4. **Bestellformel IR-03** deckt nur die Lücke zur Reserve, nicht den Wochenabsatz (R13).

**Aus dem KI-gestützten Red-Team-Review (simuliert, 8 Befunde, [`05-governance.md`](05-governance.md) §5.3), die wichtigsten:**
- Hoch: Die Bestellformel (R13) ist unbestätigt, und der Rückfall von Hand nutzt dieselbe Formel.
- Hoch: Jede Person mit Workflows Invoker kann als «Inhaber» freigeben; die Rolle ist nur eine Angabe (R11).
- Mittel: Widersprüche zwischen den Dateien (Mail «Freigabe nötig» versprochen, aber nicht angelegt; Schwellen nicht «an einer Stelle»). Behoben am 29.11.
- Stand 29.11.: 5 von 8 Befunden erledigt, 1 teilweise, 2 offen.

## Bewusst weggelassen
- **Bestellung senden, Lieferanten kontaktieren**: nur als Mail-Entwurf, `versendet = false`.
- **Dashboard, Prognosemodell**: im Brief ausgeschlossen. Ausgabe sind Tabellen in BigQuery und ein Skript.
- **Sprachmodell** für Vorwarnungs-Mails: nur als Ausblick («Das Modell liest, die Regel entscheidet»). Darum gibt es keinen Model Owner und keine Drift-Kontrolle.
- **Dataplex für die Qualitätsprüfung**: Die dbt-Prüfungen in BigQuery reichen für 160 Zeilen und kosten weniger.
- **Historisierung des Plan-Absatzes** (SCD 2), Kaffee, Frischware, Lieferantenwechsel.
- **Automatisches Löschen von `roh_*`:** Regel 13 Monate, gelöscht wird von Hand. Policy Tags, Row-Level Security und Pseudonymisierung sind nur als Betriebsausbau beschrieben (05 §4.6).
- **Review durch ein anderes Team:** Es gab keins. Das Review ist mit KI simuliert und so gekennzeichnet.
- **Rechtliche Prüfung:** DSG, DSGVO, CLOUD Act und AI Act sind nach der Vorlesung eingeordnet. Für den Prototyp reicht das, vor einem Echtbetrieb prüft eine Fachperson.

## Offen
- **Bestellformel (R13):** bewusst offen, ein echter Inhaber entscheidet (05 §6.3).
- **Workflows Invoker nur für Inhaber und Stellvertretung:** beschlossen. Umsetzung, sobald die Konten der beiden Rollen benannt sind (05 §4.2).
- **Zweiter Alarmkanal für die Stellvertretung:** beschlossen, die Adresse fehlt noch.
