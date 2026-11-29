# 05 · Governance: Betrieb, Verantwortung, Zugriff, Review

> **Auftrag:** Operations- und Governance-Konzept mit Monitoring und Verantwortlichkeiten (Episode 22, BI & AI Governance).
> **Leitfrage der Episode:** Wer entscheidet, wer kontrolliert, wer überwacht, wer greift ein?
> **Leitfrage des Produkts bleibt:** «Wie viel soll ich pro Snack bestellen, und gibt es ein Warnsignal?»
> **B4C ist fiktiv, alle Daten sind synthetisch.** Stand 29.11.2026.
> ✓ = gebaut und nachgewiesen (Datei, Tabelle, Prüfung oder Test genannt) · **festgelegt** = Entscheid vom 29.11.2026 (Abschnitt 0.2), ohne eigene Technik · ○ = offen
> **KI-Einsatz:** Dieses Dokument wurde mit Hilfe von KI (Claude) erstellt und soll vom Team geprüft werden, bevor es abgegeben wird.

## 0 In drei Sätzen

1. **Wer entscheidet:** Der Inhaber von B4C ist für Zweck, Kennzahlen, Schwellen und jede Bestellung verantwortlich. Das Team baut und betreibt, eine zweite Person der Projektleitung kontrolliert unabhängig.
2. **Wie kontrolliert wird:** Die Kontrollen sind gebaut und belegbar: 14 Prüfungen, die Schranke, zwei Alarme, `freigabe_protokoll`, die Rohdaten-Kopie pro Lauf, drei Auswertungsabfragen. Jede Kontrolle hat einen Zuständigen.
3. **Was einen Einsatz heute verhindert:** Die Bestellformel (R13) ist bewusst offen. Damit fehlt der wichtigsten Kennzahl, der Bestellmenge, eine bestätigte Definition (Abschnitt 6.3).

### 0.1 Rollen

| Rolle | Wer | verantwortet | Rolle aus der Vorlesung |
|---|---|---|---|
| **Inhaber** | B4C (fiktiv); im Prototyp entscheidet das Team in seiner Rolle | Zweck der Daten, Kennzahlen, Schwellen, Bestellfreigabe | Data Owner, KPI Owner |
| **Stellvertretung** | B4C: Schichtleitung an der Theke (fiktiv), im Prototyp von einem Teammitglied gespielt | Freigabe nach der Frist des Inhabers, Rückfall von Hand, «Inhaber anrufen» | – |
| **Projektleitung** | Team, **doppelt besetzt**: Person 1 steuert, Person 5 kontrolliert | Person 1: Planung, Prioritäten, Projektstopp. Person 5: unabhängige Kontrolle | Risk / Compliance (übernimmt Person 5) |
| **Domänenexpertise** | Team | Fachregeln R1–R5 und S1–S6, Begriffe (Katalog B1), Vorschläge für Schwellen | erarbeitet für den KPI Owner |
| **Data Engineering** | Team; verwaltet auch das Google-Cloud-Projekt (Projekt-Owner) | Job, dbt, Workflow, Zeitplan, Alarme, IAM umsetzen | Data Engineer |
| **Analyse / BI** | Team | Ausgaben, Abfragen, Auswertung der Protokolle | BI Lead |

**Model Owner:** nicht anwendbar, das Projekt hat kein ML-Modell (Abschnitt 6.4).
**Unabhängige Kontrolle:** Die Rolle Risk/Compliance gibt es im Projekt nicht. Sie übernimmt Person 5 der Projektleitung, weil sie weder Regeln schreibt noch baut. Sie prüft, ob eine Kontrolle stattgefunden hat, und meldet Lücken dem Inhaber.

### 0.2 Entscheide vom 29.11.2026

B4C ist fiktiv, einen echten Inhaber gibt es nicht. **Das Team hat diese Entscheide in der Rolle des Inhabers getroffen**, vorläufig bis zum 4-Wochen-Test mit echten Daten.

| Thema | Entscheid |
|---|---|
| Schwellen S1, S3, S4, S5, Entscheidregel, Q12, Q13 (R08) | vorläufig bestätigt bis zum 4-Wochen-Test. Keine Stufe der Ladder steigt dadurch, weil die Ladder zusätzlich echte Daten verlangt |
| Obergrenze, Reserve, Fristen | bestätigt: 1 Wochen-Plan-Absatz · 0.75 bzw. 1.5 Wochen · 09:00 und 11:00 |
| S4 «Reserve leicht erhöhen» | von 0.75 auf 1.0 Wochen (Soll 210 → 280). Steht nur hier; der Hinweistext im Code sagt weiter «Höhe offen» |
| Aufbewahrung `roh_*` | 13 Monate (6 Monate IR-06 plus Reserve), danach von Hand löschen; heute wird mit dem Projektende aufgeräumt |
| Eskalation Stufe 3 | 2 Fehlschläge hintereinander → Projektleitung und Inhaber pausieren den Zeitplan |
| «Inhaber anrufen» | macht die Stellvertretung |
| Zwei Fassungen der Bereinigung | bleiben; wer 15:00 oder 90 % ändert, ändert Python und SQL und lässt Abfrage 8 laufen |
| Rechte | Data Editor der Programmkonten nur noch auf dem Dataset (umgesetzt ✓). Workflows Invoker nur für Inhaber und Stellvertretung (beschlossen, ○ umgesetzt, sobald deren Konten benannt sind) |
| Restrisiken, bewusst akzeptiert | Container-Bau mit dem Compute-Standardkonto (Editor); Projekt-Owner kann das Protokoll ändern |
| Bestellformel (R13) | **bewusst offen** (Abschnitt 6.3) |

---

## 1 Operating Model

**Was ein Operating Model ist:** die Beschreibung, wer das Datenprodukt im Alltag wie betreibt, also welche Schritte regelmässig laufen, wer entscheidet und wo das belegt ist.

### 1.1 Vier Bausteine

| Baustein | Leitfrage | bei uns | Status |
|---|---|---|---|
| **Policies** (Grundregeln) | Was ist erlaubt, was verboten? | Das System bestellt nie selbst (`bestellmail_entwurf.versendet = false`). Nur synthetische Daten (Q07 FEHLER, wenn `herkunft` fehlt). Lieber nichts bestellen als falsch (R16) | ✓ |
| **Standards** (Mindestqualität) | Welche Qualität und Doku ist nötig? | Q01–Q07 müssen bestehen, Q08–Q14 werden gemeldet. Begriffe aus Katalog B1 als Spaltenbeschreibung (`job/transform/models/beschreibung.yml`). Kostenbremse 1 GB pro Abfrage | ✓ |
| **Decision Rights** (Entscheidungsrechte) | Wer darf freigeben? | Freigabetabelle Ampel × Phase (02-konzept.md §6), RACI (Abschnitt 2) | ✓ Freigabe gebaut · übrige Rechte festgelegt |
| **Controls** (Kontrollen) | Wie wird Einhaltung belegt? | Schranke, `freigabe_pruefen()` (Regeln getestet in `test_regeln.py`, 10 Tests), Protokolle, Abfragen 10–12 (Abschnitt 4.4) | ✓ |

### 1.2 Kontrollzyklus Define → Approve → Monitor → Respond

| Phase | Was passiert | Verantwortlich (A) · macht (R) | Artefakte, die es gibt | Status |
|---|---|---|---|---|
| **Define** (festlegen) | Zweck, Begriffe, Regeln, Schwellen, Schwere der Prüfungen | A Inhaber · R Domänenexpertise | Leitfrage und Ladder (01-automation-decision.md), Begriffe B1 in `beschreibung.yml`, Schwellen oben in `prototyp/job/regeln.py`, Prüfungen `transform/tests/q01…q14`, Entscheide (0.2) | ✓ · ○ Bestellformel (R13) |
| **Approve** (freigeben) | Bestellung freigeben, Zugang vergeben, Änderung übernehmen | A Inhaber (Bestellung, Zugang) · R Stellvertretung (Phase 2), Data Engineering (IAM, Code) | Callback im Workflow, `freigabe_pruefen()`, `freigabe_protokoll`, ANLEITUNG B/B2 (IAM), Git-Verlauf | ✓ |
| **Monitor** (überwachen) | Läuft der Lauf? Sind die Daten gut? Wird echt geprüft? | A Inhaber · R Data Engineering (Technik), Analyse/BI (Inhalt) | Zeitplan `b4c-montag`, `qualitaet_lauf` (Abfrage 6), `meta_bereinigung` (Abfrage 9), Alarme Fehlschlag und Hinweis, Abfragen 10–12 | ✓ |
| **Respond** (reagieren) | Eskalieren, Rückfall, korrigieren | A Inhaber · R Stellvertretung (von Hand bestellen), Data Engineering (Ursache beheben) | Fristen und Eskalation in `workflow.yaml`, Rückfalltabelle (03-risiken.md §2), Rückfall-Text im Alarm, Ladder-Rückfall (01 §3) | ✓ · Stufe 3 festgelegt |

### 1.3 Eine Woche im Betrieb

| Wann | Was | Wer | Status |
|---|---|---|---|
| Mo 07:30 | Lauf startet von selbst: laden → transformieren → Prüfungen → Schranke → Entwurf | Cloud Scheduler `b4c-montag` (als `b4c-workflow-sa`) | ✓ |
| Mo, sobald der Entwurf da ist | Hinweis-Mail «Freigabe nötig» | Alarm `b4c-bestellcheck Freigabe oder Eskalation` | ✓ seit 29.11. |
| Mo bis 09:00 | Entwurf ansehen und freigeben (gelb und rot einzeln mit Zahl) | Inhaber | ✓ |
| Mo bis 11:00 | Freigabe, falls der Inhaber nicht geantwortet hat (rot nur Rückfallmenge) | Stellvertretung | ✓ |
| Mo danach | Bestellung aus `bestellmail_entwurf` an den Lieferanten senden | Inhaber oder Stellvertretung | ✓ Entwurf · Versand bewusst von Hand |
| alle 4 Wochen | S1 (Soll prüfen) und Abfragen 10–12 auswerten: unveränderte Freigaben, Fehlalarme, S4 dauernd aktiv | Analyse/BI bereitet vor, Inhaber entscheidet | ✓ Abfragen · Rhythmus festgelegt |
| nach jedem Vorfall | Prüfen, ob Rückfall und Neustart stattgefunden haben | Projektleitung Person 5 | festgelegt |

---

## 2 Rollen und Verantwortlichkeiten (RACI)

**RACI** heisst: **R**esponsible macht die Arbeit, **A**ccountable trägt die Verantwortung und entscheidet (genau eine Rolle pro Zeile), **C**onsulted wird vorher gefragt, **I**nformed wird danach informiert.

**Trennung:** Der Inhaber trägt die fachliche Verantwortung (A). Die Umsetzung (R) liegt beim Team. Die unabhängige Kontrolle steht in einer eigenen Spalte und liegt nie bei der Rolle, die umsetzt.

| Aktivität | Inhaber | Stellvertretung | Projektleitung | Domänenexpertise | Data Engineering | Analyse/BI | Unabhängige Kontrolle: wer, Nachweis | technisch abgesichert? |
|---|---|---|---|---|---|---|---|---|
| **KPI-Definition** (Bestellmenge, Reichweite, Begriffe B1, Plan-Absatz) | **A** | I | I | R | C | C | Person 5: Spaltenbeschreibung in BigQuery = Katalog B1 (`beschreibung.yml`) | ✓ Beschreibungen · ○ Bestellmenge (R13) |
| **Pipeline-Änderung** (dbt, `regeln.py`, `workflow.yaml`) | I | – | **A** | C | R | C | Analyse/BI: Abfrage 8 (gleiches Ergebnis wie vorher), `test_regeln.py`, dbt-Tests | ✓ Tests |
| **Zugriffsfreigabe** (IAM für Personen) | **A** | I | C | – | R | – | Person 5: Konten in IAM gegen die Rollen vergleichen | ✓ IAM |
| **Bestellfreigabe** | **A** (R in Phase 1) | R (Phase 2) | – | – | I | I | Analyse/BI: `freigabe_protokoll` (Abfrage 4), unveränderte Freigaben (Abfrage 10) | ✓ `freigabe_pruefen()`, Abfrage 10 |
| **Schwellenänderung** | **A** | I | I | R (Vorschlag mit Begründung) | R (Code an **beiden** Stellen: `regeln.py` und SQL) | C (4-Wochen-Auswertung) | Person 5: Änderung im Git-Verlauf an beiden Stellen, danach Abfrage 8 | ✓ Git, Abfrage 8 |
| **Incident-Eskalation** (Schranke zu, Lauf scheitert, keine Freigabe) | **A** | R (Rückfall von Hand) | I | C (wenn eine Prüfung fachlich falsch ist) | R (Ursache, Neustart) | I | Person 5: Workflow-Ausführungen und Vorfälle in Monitoring nach jedem Vorfall | ✓ 2 Alarme |
| **Löschung alter Rohdaten** (`roh_*`) | **A** | – | C | – | R | C (Rückblick IR-06 braucht 6 Monate) | Person 5: Anzahl `lauf_id` in `roh_*` (Abfrage 7) | festgelegt: 13 Monate, von Hand |

**Warum die Projektleitung bei der Pipeline-Änderung A ist:** Eine Änderung am Code ändert keine fachliche Regel, solange Abfrage 8 dasselbe Ergebnis zeigt. Ändert sie eine Regel oder Schwelle, gilt die Zeile «Schwellenänderung» oder «KPI-Definition», und dann ist der Inhaber A.
**Der Inhaber ist in 6 von 7 Zeilen A.** Für einen Kleinbetrieb ist das richtig, macht ihn aber zum Engpass. Darum ist die Stellvertretung benannt (0.1).
**Zugriffsfreigabe im Prototyp:** Heute vergibt der Projekt-Owner den Zugang direkt (ANLEITUNG B2). Für synthetische Daten ist das vertretbar, im Betrieb gilt die Zeile oben.

---

## 3 Rhythmus, Qualitätskontrollen, Schwellen, Monitoring, Eskalation

### 3.1 Aktualisierungsrhythmus

| Was | Rhythmus | Grundlage | Status |
|---|---|---|---|
| Wochenlauf | jeden Montag 07:30 (Europe/Zurich) | Cloud Scheduler `b4c-montag`, 04-data-engineering.md §5 | ✓ |
| Erfassung (Strichliste, Bestand, Lieferscheine, Verderb, Vorwarnungen) | täglich bzw. am Montag, 5 CSV im Bucket | 02-konzept.md §2 | ✓ synthetisch · im Betrieb von Hand |
| Fristen der Freigabe | Inhaber bis 09:00, Stellvertretung bis 11:00 | `workflow.yaml` (5400 s und 7200 s) | ✓ bestätigt |
| Stichtag im Prototyp | fest 16.11.2026 (letzter Montag der synthetischen Daten) | ANLEITUNG D | ✓ · im Betrieb der aktuelle Montag |
| Auswertung | alle 4 Wochen Abfragen 10–12 | `prototyp/abfragen.sql` | ✓ |
| Rückblick Lieferanten | 6 Monate (IR-06) | 04 §8 | ○ braucht echte Daten |

### 3.2 Qualitätskontrollen

Die 14 Prüfungen stehen vollständig in 04-data-engineering.md §4. Für die Governance zählt die Schwere:

| Gruppe | Prüfungen | Wirkung | Wer handelt | Status |
|---|---|---|---|---|
| **FEHLER** | Q01–Q07: Doppelte, unbekanntes Produkt, negative Mengen, unmögliche Lieferung, Bestand am Stichtag fehlt, nicht als synthetisch gekennzeichnet. Auch eine Tabelle, die dbt nicht bauen kann | Schranke zu, **kein Entwurf**, E-Mail | niemand muss entscheiden, der Stopp ist automatisch. Danach Data Engineering (Ursache), Stellvertretung oder Inhaber (Rückfall) | ✓ nachgewiesen (Lauf `27260af6…`, Q06) |
| **WARNUNG** | Q08–Q14: Tag fehlt, Bestand geschätzt, Vorwarnung < 7 Tage, Namen ungenau, Strichliste < 90 % (IR-05), Vorwarnung nicht innert 1 Tag (IR-01), Bestand unplausibel | Entwurf entsteht, Ampel und Begründung zeigen den Mangel | Inhaber beim Freigeben | ✓ nachgewiesen (Lauf `8b475b8b…`: Q08, Q10, Q11) |

**Wo sichtbar:** `qualitaet_lauf`, eine Zeile pro Prüfung und Lauf (Abfrage 6). Wie viele Zeilen jede Bereinigungsregel geändert hat: `meta_bereinigung` (Abfrage 9).
**Wer eine Prüfung einführt oder ihre Schwere ändert:** wie eine Schwellenänderung, also A Inhaber, R Domänenexpertise und Data Engineering.

### 3.3 Schwellenwerte: wer legt fest, wer entscheidet bei Verletzung

Alle Werte stammen aus Mission Brief, Anforderungskatalog und Modell v5 (R08). Am 29.11.2026 hat das Team sie in der Rolle des Inhabers **vorläufig bestätigt**, bis zum 4-Wochen-Test mit echten Daten (0.2).
**Decision Right für alle Zeilen:** Der Inhaber legt fest (A), die Domänenexpertise schlägt vor und begründet (R), Data Engineering ändert den Code (R). Jede Änderung steht mit Datum und Begründung im Git-Verlauf.

| Schwelle | Wert | steht in | Wirkung, wenn überschritten | entscheidet bei Verletzung |
|---|---|---|---|---|
| S1 Ausverkauf | ≥ 2 von 4 Wochen vor **15:00** leer | `regeln.py` **und** SQL (04 §8) | Hinweis «Soll prüfen» | Inhaber, alle 4 Wochen |
| S3 Ware unterwegs | zugesagt + 2 Tage überschritten | `regeln.py` | gelb, «zuerst nachfragen» | Inhaber oder Stellvertretung, einzeln |
| S4 Lieferant | ≥ 2 von 8 zu spät oder < **90 %** | `regeln.py` **und** SQL | Hinweis «Reserve leicht erhöhen»: 1.0 statt 0.75 Wochen | Inhaber |
| S5 Verderb | > 3 % pro Woche | `regeln.py` | Hinweis «Reserve senken» | Inhaber |
| Entscheidregel / späte Vorwarnung | 2 von 3 Vorwarnungen mit ≥ 7 Tagen Vorlauf | `regeln.py`, Q10 | nicht erfüllt: S6 gesperrt, S4 gilt · Vorlauf < 7 Tage: **rot** | **nur Inhaber** |
| Reserve | 0.75 Wochen, bei Vorwarnung 1.5 (Soll 210 → 420) | `regeln.py` | S6 gelb, Einzelfreigabe | Inhaber, sonst Stellvertretung |
| Obergrenze | 1 Wochen-Plan-Absatz (80/70/70/60) | `regeln.py` | **rot**, darüber nur der Inhaber mit Begründung | **nur Inhaber**; Stellvertretung nur Rückfallmenge |
| Akzeptanz IR-05, IR-01 | Strichliste ≥ 90 % der Öffnungstage; Vorwarnung innert 1 Tag | Q12, Q13 | WARNUNG | Inhaber (Erfassung verbessern) |
| Fristen | 09:00, 11:00 | `workflow.yaml` | nächste Eskalationsstufe | automatisch |
| Kostenbremse | 1 GB pro Abfrage | `profiles.yml` | Abfrage bricht ab → FEHLER → Schranke | Data Engineering ändert, Projektleitung wird informiert (Beispiel: nach Lauf `58159986…` von 100 MB auf 1 GB gesetzt) |
| Ladder höher/zurück | z. B. 8 Wochen echte Daten, ≥ 90 % unverändert, ± 5 Stück; 1 falsche Vorwarnung → zurück | 01-automation-decision.md §3, R01 | eine Stufe höher oder zurück | Inhaber; Analyse/BI liefert die Auswertung (Abfragen 10–12) |

**Zwei Fassungen (Befund B3):** 15:00 und 90 % stehen doppelt, in `regeln.py` und im SQL, weil lokal noch `bereinigen.py` rechnet. Wer eine dieser Schwellen ändert, ändert beide Stellen und lässt danach Abfrage 8 laufen.

### 3.4 Monitoring

| Was wird überwacht | Wie | Wer sieht es | Status |
|---|---|---|---|
| Lauf gescheitert oder Schranke zu | Alarm `b4c-bestellcheck fehlgeschlagen`, 2 Bedingungen (Job, Workflow), E-Mail mit Rückfall-Text | Inhaber (E-Mail-Kanal) | ✓ getestet (Q06-Fehllauf) |
| Freigabe nötig, Eskalation | Alarm `b4c-bestellcheck Freigabe oder Eskalation` auf `b4c_ereignis` im Log | Inhaber (E-Mail-Kanal) | ✓ seit 29.11. |
| Datenqualität pro Lauf | `qualitaet_lauf` (Abfrage 6) | Data Engineering, Analyse/BI | ✓ |
| Wirkung der Bereinigung | `meta_bereinigung` (Abfrage 9) | Analyse/BI | ✓ |
| Freigaben aus Gewohnheit (R10) | Anteil unveränderter Freigaben, Minuten bis zur Antwort (Abfrage 10) | Analyse/BI → Inhaber | ✓ |
| Fehlalarme (R01) | Kam die angekündigte Störung? (Abfrage 11) | Analyse/BI → Inhaber | ✓ |
| S4 dauernd aktiv (R07) | Produkte mit S4 pro Stichtag (Abfrage 12) | Analyse/BI → Inhaber | ✓ |
| Kosten | Abrechnung im Projekt, Kostenbremse | Projektleitung | ✓ Bremse · Rappen pro Lauf (R17) |

**Erster Lauf der Abfragen 10–12 (29.11.2026, synthetische Testläufe):**
- **Abfrage 10:** Beide Freigaben durch den Inhaber waren zu 100 % unverändert, eine davon nach 0.7 Minuten. Genau dieses Muster soll im Betrieb eine Stichprobe auslösen.
- **Abfrage 11:** Bei beiden Vorwarnungen ist die Störung eingetreten, es gab keinen Fehlalarm.
- **Abfrage 12:** S4 war am 9.11. und am 16.11. bei 0 von 4 Produkten aktiv.

### 3.5 Eskalationswege

**Weg A: Freigabe** (✓ `workflow.yaml`, Hinweis-Mail bei jeder Stufe)

| Stufe | Auslöser | Wer | Was |
|---|---|---|---|
| 1 | Entwurf fertig | Inhaber | gibt frei, ändert oder lehnt ab, bis 09:00 |
| 2 | keine Antwort bis 09:00 | Stellvertretung | grün und gelb frei, rot nur Rückfallmenge, bis 11:00 |
| 3 | keine Antwort bis 11:00 | Stellvertretung | **nichts bestellt**, protokolliert; die Stellvertretung ruft den Inhaber an |

**Weg B: Lauf scheitert** (Stufen 0–2 ✓, Stufe 3 festgelegt)

| Stufe | Auslöser | Wer | Was |
|---|---|---|---|
| 0 | FEHLER in Q01–Q07 oder dbt | System | Schranke zu, kein Entwurf |
| 1 | Alarm-Mail | Inhaber | entscheidet: von Hand bestellen oder auf Neustart warten |
| 2 | Rückfall nötig | Inhaber oder Stellvertretung · Data Engineering | zählen und nach Bestellblatt bestellen (Alarmtext). Data Engineering sucht die Ursache (Workflow-Ausführung, Abfrage 6), behebt sie und startet neu |
| 3 | 2 Fehlschläge hintereinander | Projektleitung Person 1 mit Inhaber | Zeitplan pausieren (ANLEITUNG D), Bestellblatt bis auf Weiteres |

**Weg C: fachliches Warnsignal** (Ladder-Rückfall, 01 §3): Fehlalarm, Verderb > 3 % oder Mengen oft geändert → eine Stufe zurück. Analyse/BI meldet (Abfragen 10–12), der Inhaber entscheidet.
**Weg D: Verdacht auf Missbrauch** (R02, R11): Der Inhaber lehnt den Entwurf ab, Data Engineering entzieht den Zugang (ANLEITUNG B2), Person 5 prüft das Protokoll.

---

## 4 Zugriff und Datenschutz

**Least Privilege** heisst: Jedes Konto bekommt nur die Rechte, die es für seine Aufgabe braucht. **IAM** ist die Rechteverwaltung von Google Cloud.

### 4.1 Konten und Rechte (geprüft am 29.11.2026)

| Konto | Rechte | wofür | Bewertung |
|---|---|---|---|
| `b4c-job-sa` (Job) | BigQuery Data Editor **nur auf dem Dataset** `b4c_bestellcheck` · Job User (Projekt) · Storage Object Viewer **nur auf dem Bucket** | CSV lesen, Tabellen schreiben | ✓ seit 29.11. nur Dataset |
| `b4c-workflow-sa` (Workflow, Zeitplan) | BigQuery Data Editor **nur auf dem Dataset** · Job User, Logs Writer, Cloud Run Viewer, Workflows Invoker (Projekt) · Cloud Run Developer **nur auf `b4c-wochenlauf`** | Job starten, Schranke lesen, Anfrage speichern, Hinweise loggen, Lauf am Montag starten | ✓ seit 29.11. nur Dataset · Invoker geht nur auf dem Projekt (ANLEITUNG D) |
| Teammitglied (heute 1 Konto neben dem Projekt-Owner) | Betrachter, BigQuery-Jobnutzer, Workflows Invoker (Projekt) | ansehen, abfragen, Lauf starten, freigeben | ✓ kein Löschen · ○ kann als «Inhaber» antworten (R11) |
| Projekt-Owner | alle Rechte | Aufbau, Zugang, Aufräumen | nötig; Restrisiko akzeptiert |
| Compute-Standardkonto | Editor | baut den Container (Cloud Build) | breiter als nötig; Restrisiko akzeptiert |

### 4.2 Rollen → Rechte

| Rolle | bekommt | bekommt nicht | Status |
|---|---|---|---|
| Inhaber | Betrachter, Jobnutzer, Workflows Invoker; als Einziger Schreibrecht auf den Bucket (Vorwarnungen, R02) | – | ○ Konto benennen |
| Stellvertretung | Betrachter, Jobnutzer, Workflows Invoker | Schreibrecht auf den Bucket | ○ Konto benennen |
| Domänenexpertise, Analyse/BI, Projektleitung | Betrachter, Jobnutzer | **Workflows Invoker** | beschlossen · ○ umgesetzt, sobald Inhaber und Stellvertretung ein Konto haben |
| Data Engineering (Projekt-Owner) | Owner für Aufbau und Aufräumen | – | ✓ |
| Konten der Programme | Data Editor nur auf dem Dataset | Data Editor auf dem Projekt | ✓ seit 29.11., Testlauf `5ed36c7d…` danach erfolgreich |

**Wer welche Rolle hat:** Die Liste «Konto → Rolle» führt der Projekt-Owner. E-Mail-Adressen stehen bewusst nicht im Repo.
**Die Rolle an das Konto koppeln (R11):** Heute ist `--rolle Inhaber` in `freigeben.py` nur eine Angabe, mitprotokolliert wird das Konto. Hat nur noch Inhaber und Stellvertretung das Recht Workflows Invoker, kann niemand sonst antworten. ○

### 4.3 Datenstandort

Bucket, Dataset, Job, Workflow, Zeitplan und Container-Ablage liegen in **`europe-west6` (Zürich)** (ANLEITUNG A, 02-konzept.md). ✓
Cloud Logging speichert seine Einträge am Standort **«global»**, nicht in Zürich: normale Logs 30 Tage, Audit-Logs 400 Tage (geprüft am 29.11.). Darin stehen die Ereignisse des Workflows wie `b4c_ereignis` mit Lauf-Nummer und Rolle. ✓
Das Sprachmodell im Ausblick liefe über die **EU-Multiregion** (02 §8). Daten würden dann die Schweiz verlassen, das muss der Inhaber vorher entscheiden. ○

### 4.4 Nachvollziehbarkeit (Auditability)

**Auditability** heisst: Man kann später prüfen, wer was wann geändert, freigegeben oder angesehen hat.

| Frage | Nachweis | Status |
|---|---|---|
| Wer hat was freigegeben? | `freigabe_protokoll`: Rolle, Konto, Zeitpunkt, Vorschlag, freigegebene Menge, Status, Kommentar, Phase (Abfrage 4) | ✓ · Rolle nur Angabe (4.2) |
| Wird nur durchgeklickt? | Abfrage 10 | ✓ |
| Mit welchen Daten wurde gerechnet? | `roh_*` mit `lauf_id` und `geladen_um`, eine Kopie pro Lauf, nichts überschrieben (Abfrage 7) | ✓ 159 Zeilen pro Lauf |
| Was hat die Bereinigung geändert? | `meta_bereinigung` (Abfrage 9) | ✓ |
| Waren die Daten gut genug? | `qualitaet_lauf` (Abfrage 6) | ✓ |
| Welche Schritte liefen? | Workflow-Ausführungen, Aufruf-Log `--call-log-level=log-all-calls` (ANLEITUNG A) | ✓ |
| Wer hat Code oder Schwellen geändert? | Git-Verlauf, Entscheide in 0.2 | ✓ |
| Wer hat Rechte geändert? | Admin-Audit-Logs von Google Cloud: immer eingeschaltet, 400 Tage | ✓ geprüft 29.11. |
| Lässt sich das Protokoll nachträglich ändern? | Ja, von den Programmkonten (nur im Dataset) und vom Projekt-Owner. Datenzugriffs-Logs sind nicht eingeschaltet | Restrisiko akzeptiert (Befund B7) |

### 4.5 Datenschutz

**Heute:** Die Daten sind synthetisch und enthalten **keine Personendaten** (Q07 prüft die Kennzeichnung). Die einzige personenbezogene Spur ist das **Konto in `freigabe_protokoll`**, also die Google-Adresse der Person, die freigibt. Es bleibt bewusst drin, weil es der Nachweis für «wer hat freigegeben» ist. Sehen können es alle mit Betrachter-Recht im Projekt. Es wird gelöscht, wenn das Projekt aufgeräumt wird (ANLEITUNG E). ✓

**Rechtliche Einordnung.** Sie stützt sich nur auf den Kontext der Vorlesung (`unterlagen/episode22_bi_ai_governance_kontext.md` §9) und ist **nicht juristisch geprüft**. Für einen Prototyp mit synthetischen Daten reicht das. Vor einem Echtbetrieb prüft eine Fachperson.

| Rechtsrahmen | laut Vorlesung | heute | im Echtbetrieb | Folge für uns |
|---|---|---|---|---|
| Schweizer DSG (SR 235.1, seit 1.9.2023) | Anforderungen bei Bearbeitung von Personendaten | nicht einschlägig für die Daten des Bestell-Checks (synthetisch); einzige Spur: Konto im Protokoll | relevant: Konten von Mitarbeitenden in der Freigabe; Namen in Lieferanten-Mails, falls das Sprachmodell sie liest | Zweck des Kontos festgehalten (Nachweis), nur das Team sieht es ✓ |
| EU-DSGVO (2016/679) | gilt, soweit räumlicher und sachlicher Anwendungsbereich eröffnet | nicht einschlägig | nur, wenn dieser Bereich eröffnet ist | vor Echtbetrieb prüfen lassen |
| US CLOUD Act (2018) | bestimmte Herausgabepflichten erfasster US-Anbieter, **kein pauschaler Zugriff** | Google ist ein US-Anbieter, darum laut Vorlesung relevant, auch bei Region Zürich. Betroffen wären heute nur synthetische Zahlen | Bestell- und Absatzzahlen eines Kleinbetriebs, keine Personendaten im Kern | Datenstandort Zürich ✓, keine Personendaten in den Fachtabellen ✓ |
| EU AI Act (2024/1689) | risikobasierte Pflichten für bestimmte KI-Systeme, je nach Rolle, Use Case und zeitlicher Geltung | nicht anwendbar: kein KI-System im Projekt | erst mit dem Sprachmodell-Ausblick zu prüfen | – |

### 4.6 Betriebsausbau (nicht gebaut)

| Massnahme | in einem Satz | wann sinnvoll |
|---|---|---|
| **Policy Tags** (Schutz einzelner Spalten) | Eine Spalte wie `konto` ist nur für bestimmte Rollen lesbar, alle anderen sehen sie nicht. | sobald echte Konten von Mitarbeitenden im Protokoll stehen |
| **Row-Level Security** (Schutz einzelner Zeilen) | Eine Person sieht nur die Zeilen, die zu ihr gehören, zum Beispiel nur ihren Standort. | erst bei mehreren Standorten |
| **Pseudonymisierung** | Das Konto wird durch ein Kürzel ersetzt, die Zuordnung liegt getrennt beim Inhaber. | wenn das Team die Protokolle auswertet, ohne Namen sehen zu müssen |
| **Automatisches Löschen von `roh_*`** | Alte Kopien löschen sich nach 13 Monaten selbst; heute geschieht das von Hand. | im Echtbetrieb |

---

## 5 KI-gestütztes Red-Team-Review (simuliert)

> **Hinweis:** Dieses Review wurde mit Hilfe von KI in der Rolle eines externen Teams durchgeführt und stammt nicht von einem realen anderen Team.

**Red-Team-Review** heisst: Jemand, der das Konzept nicht geschrieben hat, sucht gezielt nach Lücken, falschen Annahmen und Widersprüchen. **Failure Mode** heisst: eine Art, wie das Datenprodukt versagen kann.
**Vorgehen:** Die Failure Modes stammen aus R01–R17 (03-risiken.md) und sind nicht neu erfunden. Geprüft wurde jeder davon gegen die fünf Säulen und die drei Transparenzfragen, in der ersten Fassung dieses Dokuments und in den Dateien des Ordners.

### 5.1 Failure Modes aus R01–R17

| FM | Failure Mode | aus | Säule | Transparenzfrage |
|---|---|---|---|---|
| FM1 | Vorwarnung falsch, gefälscht, zu spät oder nicht erfasst | R01–R04 | Quality & Trust, Policies | Lineage (Kanal, Vorlauf in der Begründung) |
| FM2 | Stiller Datenfehler: nicht gezählt, Tag fehlt, echt und synthetisch gemischt, Blick in die Zukunft | R05, R06, R09, R14 | Quality & Trust | Lineage |
| FM3 | Schwellen falsch, Alarmmüdigkeit | R07, R08 | Ownership | Explainability (Regel statt Modell) |
| FM4 | Bestellmenge falsch: Formel, Überbestellung | R12, R13 | Ownership, Quality & Trust | Explainability |
| FM5 | Freigabe aus Gewohnheit oder durch die falsche Person | R10, R11 | Policies, Compliance | Auditability |
| FM6 | Kein Entwurf oder keine Freigabe | R15, R16 | Ownership | Auditability |
| FM7 | Kosten | R17 | Policies | – |

### 5.2 Prüfraster

| Säule / Frage | Urteil | Begründung |
|---|---|---|
| Ownership | **schwächste Säule** | Schwellen, Bestellformel und Stellvertretung hatten keine bestätigte Entscheidung (R08, R13, README) |
| Policies | mittel | Grundregeln gebaut (nie selbst bestellen, nur synthetisch), aber Freigabe-Rolle nicht technisch erzwungen |
| Quality & Trust | stark | 14 Prüfungen, Schranke, Nachweis gleicher Zahlen (04 §6) |
| Transparency | stark bei Lineage | Rohdaten-Kopie pro Lauf, Stufen `stg_*` → Sternschema, Protokoll der Bereinigung |
| Compliance | mittel | keine Personendaten, Region Zürich; Rechtliches nur nach Vorlesung |
| Lineage | ✓ | Abfragen 7 und 9 führen jeden Entwurf auf seine Rohdaten zurück |
| Explainability | ✓ ohne Modell | jede Menge hat eine Begründung im Klartext (`bestellentwurf.begruendung`); kein Modell zu erklären |
| Auditability | teilweise | Protokoll vorhanden, aber Rolle nur Angabe und Protokoll änderbar |

### 5.3 Befunde

| # | Befund | Schwere | betroffen | Gegenmassnahme | Rolle | Status 29.11. |
|---|---|---|---|---|---|---|
| **B1** | Die Kennzahl Bestellmenge hat keine bestätigte Definition. Ohne S6 schlägt die Formel oft 0 vor, obwohl 280 Snacks pro Woche verkauft werden. Auch der Rückfall von Hand (Alarmtext: «Formel Soll − Bestand − unterwegs») und die Rückfallmenge nutzen dieselbe Formel, der Fallback erbt also den Fehler | **hoch** | R13, `alarm-fehlschlag.yaml`, `regeln.py` | als offene Governance-Entscheidung benannt (6.3); Alarmtext weist darauf hin | Inhaber (A), Domänenexpertise | ○ **bewusst offen** |
| **B2** | Jede Person mit Workflows Invoker kann mit `--rolle Inhaber` antworten. Die Regeln «rot nur Inhaber» und «Stellvertretung nur Rückfallmenge» prüfen nur die Angabe, nicht die Person | **hoch** | R11, `freigeben.py` Z. 9–10, ANLEITUNG B2 | Invoker nur für Inhaber und Stellvertretung (4.2); Kontrolle über Abfrage 10 und `freigabe_protokoll.konto` | Data Engineering, Person 5 | ○ beschlossen, Konten noch nicht benannt |
| **B3** | Widerspruch: R08 sagte «alle Schwellen an einer Stelle (`regeln.py`)», 04 §8 sagt, 15:00 und 90 % stehen doppelt (Python und SQL) | mittel | R08, 04 §8 | Regel «beide Stellen ändern, dann Abfrage 8»; R08 angepasst | Data Engineering, Person 5 | ✓ |
| **B4** | Widerspruch: R16 und 02 §7 versprachen eine E-Mail an den Inhaber bei «Freigabe nötig» und «keine Freigabe», angelegt war nur der Fehlschlag-Alarm | mittel | R16, 02 §7, 04 §8, `alarm-hinweis.yaml` | Hinweis-Alarm angelegt, 02, 03, 04 angepasst | Data Engineering | ✓ |
| **B5** | Schwellen ohne Owner: R08 verlangte «mit dem Inhaber bestätigen», aber niemand war zuständig, und eine Bestätigung wurde nirgends festgehalten | mittel | R08, `regeln.py` | Decision Right in 3.3; vorläufige Bestätigung in 0.2 | Inhaber | ✓ |
| **B6** | Der Inhaber ist in 6 von 7 RACI-Zeilen A, aber die Stellvertretung hatte keinen Namen und keinen eigenen Alarmkanal. Der Alarmtext richtete sich an sie, 02 §7 an den Inhaber | mittel | 05 §2, README, `alarm-fehlschlag.yaml` | Stellvertretung benannt (0.1); Alarmtext: Mail an den Inhaber, Rückfall durch ihn oder die Stellvertretung | Inhaber, Data Engineering | ✓ · ○ zweiter Kanal (Adresse fehlt) |
| **B7** | Das Protokoll ist nicht manipulationssicher: Beide Programmkonten hatten Data Editor auf dem ganzen Projekt, der Projekt-Owner hat alle Rechte. Audit Logs waren nicht geprüft | mittel | ANLEITUNG A, 4.4 | Data Editor nur noch auf dem Dataset; Audit Logs geprüft; Projekt-Owner als Restrisiko akzeptiert | Data Engineering | ✓ |
| **B8** | Rohdaten ohne Löschregel: `roh_*` wächst um rund 160 Zeilen pro Lauf. «Nach 13 Monaten löschen» stand nur als Möglichkeit (04 §8), ohne Zuständigen | tief | 04 §8 | RACI-Zeile «Löschung»; Regel 13 Monate, von Hand (0.2) | Inhaber, Data Engineering | ✓ |

Durchgesehen von: ______ (Person/Rolle), Datum: ______

**Fazit des Reviews:** Technik und Lineage sind belastbar. Schwach war die Ownership: Die zentrale Kennzahl, die Schwellen und die Freigabe-Rolle hatten keinen bestätigten, technisch gebundenen Verantwortlichen.
**Stand nach der Umsetzung (29.11.2026):** 5 Befunde erledigt (B3, B4, B5, B7, B8), B6 bis auf den zweiten Alarmkanal. Offen bleiben B1 (bewusst, Abschnitt 6.3) und B2 (wartet auf die Konten von Inhaber und Stellvertretung).

---

## 6 Gegenmassnahmen, Fallback, menschliche Verantwortung

**Fallback** heisst: der Weg, auf dem trotzdem richtig gehandelt wird, wenn das System ausfällt oder falsch liegt. **Übersteuern** heisst: Ein Mensch setzt seine Entscheidung an die Stelle des Vorschlags.

### 6.1 Pro Failure Mode

| FM | Gegenmassnahme | Fallback (03-risiken.md §2) | Übersteuerungs- oder Stopp-Recht |
|---|---|---|---|
| FM1 Vorwarnung | ✓ S6 nur vorbereitet, gelb, Einzelfreigabe, Obergrenze · ✓ rot bei Vorlauf < 7 Tagen · ✓ Reserve fällt nach Störungsende zurück · ✓ Fehlalarme zählen (Abfrage 11) · ○ Rückruf beim Lieferanten | Entscheidregel nicht erfüllt → S6 gesperrt, S4 gilt | **Inhaber**: lehnt ab oder schreibt eine eigene Menge; rot nur er |
| FM2 stiller Datenfehler | ✓ Schranke (Q06, Q07 FEHLER) · ✓ «geschätzt» und «fehlt» statt 0, Ampel gelb · ✓ Fenster enden vor dem Stichtag | zählen, Lauf neu starten; sonst Bestellblatt von Hand | **System** stoppt von selbst; Neustart **Data Engineering** |
| FM3 Schwellen | ✓ beschriftet in `regeln.py` (und SQL) · ✓ vorläufig bestätigt · ✓ S4 nur Hinweis, keine Mail; Abfrage 12 | Ladder eine Stufe zurück | **Inhaber** ändert Schwellen (A) |
| FM4 Bestellmenge | ✓ Obergrenze → rot · ✓ gelb und rot nur mit selbst geschriebener Zahl · ○ Formel (6.3) | Stellvertretung nur Rückfallmenge; Inhaber setzt die Menge selbst | **Inhaber** übersteuert jede Menge |
| FM5 Freigabe | ✓ Sammelfreigabe nur für grün · ✓ Senden nur mit Workflows Invoker · ✓ rot nie durch die Stellvertretung · ✓ Abfrage 10 · ○ Invoker nur für Inhaber und Stellvertretung | Bestellung wird nie automatisch gesendet (`versendet = false`), ein Mensch sendet | **Inhaber** (Stichprobe, ablehnen); **Data Engineering** entzieht Zugang |
| FM6 kein Entwurf / keine Freigabe | ✓ Alarm Fehlschlag · ✓ Hinweis-Mail · ✓ «nichts bestellt» wird protokolliert | Bestellblatt von Hand; Stellvertretung ruft den Inhaber an | **Inhaber, Stellvertretung** bestellen von Hand |
| FM7 Kosten | ✓ Kostenbremse 1 GB, 1 Lauf pro Woche | Zeitplan pausieren (ANLEITUNG D), Projekt aufräumen (E) | **Projektleitung Person 1** entscheidet, Data Engineering führt aus |

### 6.2 Menschliche Verantwortung

- **Das System bestellt nie selbst.** Es rechnet, warnt und bereitet vor. Jede Menge gibt ein Mensch frei, die Bestellung sendet ein Mensch (01 §1). ✓
- **Lieber nichts als falsch.** Antwortet niemand, wird nichts bestellt, und das steht im Protokoll (R16). ✓
- **Wer stoppen darf:**

| was stoppen | wer | wie | Status |
|---|---|---|---|
| einen Entwurf | Inhaber, in Phase 2 Stellvertretung | `freigeben.py --ablehnen` | ✓ |
| einen Lauf | System (Schranke) | FEHLER in Q01–Q07 | ✓ |
| den Wochenrhythmus | Projektleitung Person 1 oder Inhaber entscheiden, Data Engineering führt aus | Zeitplan pausieren (ANLEITUNG D) | festgelegt |
| das ganze Projekt | Projektleitung Person 1 mit Inhaber, Ausführung Projekt-Owner | Aufräumen (ANLEITUNG E); die Erfassungslisten bleiben brauchbar | festgelegt |

### 6.3 Offene Governance-Entscheidung: die Bestellformel (R13)

**Was offen ist:** IR-03 rechnet «Soll − Bestand − unterwegs». Das deckt nur die Lücke zur Reserve, nicht den Absatz bis zur nächsten Lieferung. Ohne S6 schlägt die Regel oft 0 vor (Rückfallmenge am 9. und 16.11. überall 0), obwohl 280 Snacks pro Woche verkauft werden. In den Daten bestellt der Inhaber «Absatz + Lücke», zum Beispiel am 26.10. Muesliriegel 88 statt 8 (R13).

**Warum das heute einen verantwortbaren Einsatz verhindert:**
1. Die Bestellmenge ist die Antwort auf Q-02, also die Kennzahl, auf der jede Bestellung beruht. Sie hat keine vom KPI Owner bestätigte Definition.
2. Eine Freigabe ist dann keine Prüfung mehr. Der Inhaber müsste jede Menge selbst neu rechnen, und genau das soll das System ihm abnehmen.
3. Auch der Rückfall erbt den Fehler: Die Rückfallmenge und das Bestellblatt im Alarmtext nutzen dieselbe Formel (Befund B1).

**Warum R13 und nicht R08 (Schwellen):** Die meisten Schwellen wirken als Hinweis (Stufe 2), und der 4-Wochen-Test kann sie auswerten. Die Formel wirkt direkt auf jede Menge.
**Warum das Team sie bewusst offen lässt:** Die Formel bestimmt jede Bestellung. Diese Entscheidung soll ein echter Inhaber treffen, nicht das Team stellvertretend.
**Wer entscheidet:** Inhaber (A). Die Domänenexpertise bereitet zwei Varianten vor (Katalog-Formel, «Absatz + Lücke»), Analyse/BI vergleicht sie mit `bestellt` in den Daten. Bis dahin bleibt S2 auf Stufe 3 (01 §3).

### 6.4 KI: heute nicht anwendbar, Ausblick

Das Projekt hat **kein ML-Modell** und kein Sprachmodell. Model Owner, Modellgüte, Bias und Drift sind darum nicht anwendbar. Die Ergebnisse stammen aus festen Regeln mit Begründung im Klartext.
**Ausblick** (02-konzept.md §8, nicht gebaut): `gemini-3.8-flash` über die BigQuery-Verbindung `vertex-ai` könnte Vorwarnungs-Mails zu Feldern lesen. Es gilt: **Das Modell liest, die Regel entscheidet.** Kämen echte Mails dazu, gilt vorher: Model Owner ist Data Engineering für den Betrieb und der Inhaber für die Freigabe des Einsatzes (festgelegt). Dazu kommen eine Stichprobe «gelesene Felder gegen Mail» und eine Neubeurteilung von Datenstandort (EU-Multiregion) und Datenschutz (Namen in Mails).

---

## 7 Begriffe in einem Satz

| Begriff | Bedeutung |
|---|---|
| **Governance** | Wer über ein Datenprodukt entscheidet, wer kontrolliert, wer überwacht und wer eingreift, und wie man das belegt. |
| **Operating Model** | Beschreibung des Betriebs: was regelmässig läuft, wer entscheidet, wo es belegt ist. |
| **Kontrollzyklus** | Festlegen → Freigeben → Überwachen → Reagieren, immer wieder von vorn. |
| **Data Owner / KPI Owner** | Wer über den Zweck der Daten bzw. die Definition einer Kennzahl entscheidet; bei uns der Inhaber. |
| **RACI** | Tabelle, die pro Aufgabe festlegt, wer macht (R), wer verantwortet (A), wer gefragt (C) und wer informiert (I) wird. |
| **Decision Right** | Das Recht, eine bestimmte Entscheidung zu treffen, zum Beispiel eine Schwelle festzulegen. |
| **Schwelle** | Grenzwert, ab dem eine Regel anschlägt, zum Beispiel Verderb über 3 %. |
| **Eskalation** | Weitergabe an die nächste Rolle, wenn die erste nicht reagiert oder nicht entscheiden darf. |
| **Least Privilege** | Jedes Konto bekommt nur die Rechte, die es braucht. |
| **IAM** | Rechteverwaltung von Google Cloud: wer darf was mit welcher Ressource. |
| **Lineage** | Woher ein Wert kommt und welche Schritte ihn verändert haben. |
| **Explainability** | Ob sich ein Ergebnis verständlich begründen lässt. |
| **Auditability** | Ob sich Änderungen, Freigaben und Zugriffe später überprüfen lassen. |
| **Audit Log** | Protokoll von Google Cloud, wer wann welche Einstellung oder welches Recht geändert hat. |
| **Red-Team-Review** | Prüfung durch jemanden, der das Konzept nicht geschrieben hat und gezielt Schwächen sucht; bei uns mit KI simuliert. |
| **Failure Mode** | Eine Art, wie das Produkt versagen kann. |
| **Fallback** | Der Ersatzweg, wenn das System ausfällt oder falsch liegt. |
| **CLOUD Act** | US-Gesetz mit bestimmten Herausgabepflichten für erfasste US-Anbieter, kein pauschaler Zugriff (laut Vorlesung). |

---

## 8 Selbstkontrolle

**Checkliste aus dem Kontext der Vorlesung** (`unterlagen/episode22_bi_ai_governance_kontext.md` §12):

| Punkt | Stand | was offen bleibt |
|---|---|---|
| Jede Kennzahl hat eine dokumentierte Definition und einen KPI Owner | **teilweise**: Begriffe B1 als Spaltenbeschreibung ✓, KPI Owner = Inhaber ✓ | Bestellmenge (R13) bewusst offen; Plan-Absatz 80/70/70/60 bleibt eine Annahme aus Modell v5 |
| Jede Freigabe hat genau eine accountable Rolle | ✓ 7 RACI-Zeilen mit je genau einem A | Modell-Freigabe entfällt (kein Modell) |
| Jede Kontrolle ist überprüfbar (Log, Check, Protokoll) | ✓ Abschnitt 4.4, Abfragen 10–12, Audit Logs geprüft | – |
| Lineage, Explainability, Auditability adressiert | Lineage ✓, Explainability ✓ (Regeln, keine KI), Auditability ✓ mit Restrisiko | Rolle nur Angabe bis B2 umgesetzt |
| Rechtsrahmen geprüft und in Policies übersetzt | ✓ für den Prototyp: nach Vorlesung eingeordnet, Policies abgeleitet (nur synthetisch, Region Zürich, Zweck des Kontos) | juristische Prüfung vor einem Echtbetrieb |
| Human Oversight und Eskalationsweg rollenbasiert festgelegt | ✓ Abschnitte 3.5 und 6.2, Stellvertretung benannt | zweiter Alarmkanal |

**Abgleich der Ableitung (§12 des Kontexts) mit dem Auftrag:**
- RACI-Spalten: Statt der Vorlesungsrollen (Data Owner, KPI Owner, Model Owner, BI Lead, Data Engineer, Risk/Compliance) stehen die Rollen aus dem Projekt. Die Zuordnung steht in Abschnitt 0.1.
- RACI-Zeilen: «Modell-Release» entfällt, weil es kein Modell gibt. Aus «Löschanfragen» wird «Löschung alter Rohdaten», weil es keine Personendaten gibt, deren Löschung jemand verlangen könnte.
- Policy Tags, Row-Level Security und Pseudonymisierung schlägt §12 als Umsetzung vor. Hier stehen sie nur als Betriebsausbau (4.6).
- Episode 21 («Five Signals of Data Health») liegt nicht im Ordner und wird nicht verwendet.
- «Review durch ein anderes Team»: Es gibt keins. Das Review ist KI-gestützt simuliert und so gekennzeichnet (Abschnitt 5).
