# Präsentation · Governance-Konzept Bestell-Check B4C

> **Thema:** Operations- und Governance-Konzept mit Monitoring und Verantwortlichkeiten. Grundlage: [`05-governance.md`](05-governance.md).
> **Folien:** [`praesentation/B4C Governance 2026-11-29.pptx`](praesentation/) (Sprechtext in den Notizen, gleicher Stil wie SW11).
> **Dauer:** höchstens 10 Minuten bei 120 Wörtern pro Minute, also höchstens 1200 gesprochene Wörter. **Keine Demo**: gezeigt werden nur Tabellen und Dateien, die es schon gibt.
> **B4C ist fiktiv, alle Daten sind synthetisch.** Das gehört auf die Titelfolie und in die Fusszeile.
> **KI-Einsatz:** Diese Vorlage wurde mit Hilfe von KI (Claude) erstellt und soll vom Team geprüft werden, bevor wir sie vortragen.

## Besetzung

5 Personen auf die vier Rollen der Präsentation aus Woche 11. **Die Projektleitung ist doppelt besetzt.** Person 1 steuert, Person 5 übernimmt die unabhängige Kontrolle (Vorschlag für die fehlende Rolle Risk/Compliance, 05-governance.md Abschnitt 0). Wer welche Nummer ist, legt das Team fest.

| Abschnitt | Thema | Sprecher | Auftragspunkt |
|---|---|---|---|
| 1 | Wer entscheidet? Operating Model | Person 1 (Projektleitung) | 1 |
| 2 | RACI und Schwellen | Person 2 (Domänenexpertise) | 2, 3 |
| 3 | Rhythmus, Prüfungen, Monitoring, Eskalation | Person 3 (Data Engineering) | 3 |
| 4 | Zugriff, Nachvollziehbarkeit, Datenschutz | Person 4 (Analyse/BI) | 4 |
| 5 | KI-gestütztes Red-Team-Review, Fallback, offene Entscheidung | Person 5 (Projektleitung, Kontrolle) | 5, 6 |

---

## Abschnitt 1 · Wer entscheidet? Unser Operating Model

**Sprecher:** Person 1 (Projektleitung)

**Folie:**
- Titel: «Bestell-Check B4C: Wer entscheidet, wer kontrolliert, wer greift ein?» · «B4C fiktiv, Daten synthetisch» · «Unterlagen mit Hilfe von KI erstellt»
- Kontrollzyklus als Kreis: Define → Approve → Monitor → Respond
- je Phase: wer verantwortet, welches Artefakt es schon gibt (`beschreibung.yml`, `regeln.py`, `freigabe_protokoll`, `qualitaet_lauf`, Alarm, Rückfalltabelle)
- Trennung: Inhaber verantwortet · Team baut und betreibt · Person 5 kontrolliert

**Quelle:** `05-governance.md` Abschnitte 0 und 1.2

**Sprechtext:**

> Guten Tag. Letzte Woche haben wir gezeigt, dass unser Bestell-Check technisch läuft. Jeden Montag um halb acht lädt er die Daten, prüft sie und rechnet einen Bestellvorschlag. Heute geht es um eine andere Frage: Dürfen wir ihn betreiben, und wer ist verantwortlich? Kurz gesagt: Wer entscheidet, wer kontrolliert, wer überwacht und wer greift ein?
>
> Zwei Hinweise vorweg. B4C ist fiktiv, alle Daten sind synthetisch. Und unsere Unterlagen sind mit Hilfe von KI entstanden, und wir prüfen sie als Team.
>
> Unser Operating Model folgt dem Kontrollzyklus mit vier Phasen. Für jede Phase haben wir notiert, wer verantwortlich ist und welche Datei oder Tabelle es belegt. Define: Der Inhaber legt Zweck, Begriffe und Schwellen fest. Die Begriffe stehen schon als Beschreibung bei den Spalten in BigQuery, die Schwellen oben im Regelcode. Approve: Jede Bestellmenge gibt ein Mensch frei, zuerst der Inhaber bis neun Uhr, dann die Stellvertretung bis elf. Monitor: Bei jedem Lauf laufen vierzehn Prüfungen, das Ergebnis steht in einer eigenen Tabelle, und scheitert ein Lauf, kommt eine E-Mail. Respond: Dann gilt der Rückfall: Bestand zählen und von Hand bestellen.
>
> Wichtig ist uns die Trennung von drei Dingen. Der Inhaber trägt die fachliche Verantwortung. Das Team baut und betreibt. Und eine zweite Person der Projektleitung, Person 5, kontrolliert unabhängig, weil sie weder Regeln schreibt noch baut. Wie die Rollen im Detail verteilt sind, zeigt jetzt Person 2.

**Wortzahl:** 226 Wörter · ca. 1.9 Minuten

---

## Abschnitt 2 · RACI und Schwellen: wer legt fest, wer entscheidet

**Sprecher:** Person 2 (Domänenexpertise)

**Folie:**
- RACI-Tabelle (aus `05-governance.md` §2): 7 Aktivitäten × 6 Rollen, A hervorgehoben
- Kasten: «Inhaber in 6 von 7 Zeilen A → Engpass, darum Stellvertretung festgelegt (Schichtleitung an der Theke)»
- Schwellen-Beispiele: Verderb > 3 % · 2 von 4 Wochen ausverkauft · Vorwarnung ≥ 7 Tage · Obergrenze 1 Wochen-Plan-Absatz
- «Schwellen sind Annahmen (R08), am 29.11. in der Rolle des Inhabers vorläufig bestätigt, bis zum 4-Wochen-Test»
- Decision Right: Inhaber legt fest · Fachseite schlägt vor · Data Engineering ändert den Code · Bestätigung im Git-Verlauf

**Quelle:** `05-governance.md` Abschnitte 2 und 3.3; `03-risiken.md` R08

**Sprechtext:**

> Danke. Ich vertrete die Fachseite, also Regeln und Begriffe. Unsere RACI-Matrix hat sieben Zeilen, von der Definition der Kennzahlen bis zur Löschung alter Rohdaten. RACI heisst: R macht die Arbeit, A trägt die Verantwortung, C wird vorher gefragt, I wird informiert. Pro Zeile gibt es genau ein A.
>
> Der Inhaber ist in sechs von sieben Zeilen A: bei Kennzahlen, Zugriff, Bestellfreigabe, Schwellen, Vorfällen und Löschung. Nur bei einer reinen Code-Änderung ist die Projektleitung A, solange das Ergebnis gleich bleibt. Für einen Kleinbetrieb ist das richtig, aber der Inhaber wird so zum Engpass. Deshalb haben wir eine Stellvertretung festgelegt: die Schichtleitung an der Theke.
>
> Zu den Schwellen. Beispiele sind: Verderb über drei Prozent, in zwei von vier Wochen ausverkauft, Vorwarnung mindestens sieben Tage vorher. Alle sind Annahmen aus Brief, Katalog und Modell. Weil B4C fiktiv ist, haben wir sie am 29. November in der Rolle des Inhabers vorläufig bestätigt, bis zu einem Test mit vier Wochen echter Daten. Grundsätzlich gilt: Der Inhaber bestimmt jede Schwelle. Wir von der Fachseite schlagen sie mit Begründung vor, Data Engineering ändert den Code, und jede Änderung steht mit Datum im Git-Verlauf. Höher automatisiert wird erst mit echten Daten.
>
> Und wer entscheidet, wenn eine Schwelle verletzt ist? Bei einem Hinweis, etwa zu viel Verderb, der Inhaber beim Freigeben. Bei einer roten Zeile, also einer zu späten Vorwarnung oder einer Menge über der Obergrenze, nur der Inhaber. Wie das technisch überwacht wird, erklärt Person 3.

**Wortzahl:** 238 Wörter · ca. 2.0 Minuten

---

## Abschnitt 3 · Rhythmus, Prüfungen, Monitoring, Eskalation

**Sprecher:** Person 3 (Data Engineering)

**Folie:**
- Rhythmus: Mo 07:30 Lauf · bis 09:00 Inhaber · bis 11:00 Stellvertretung
- Prüfungen: Q01–Q07 FEHLER → Schranke zu, kein Entwurf, E-Mail · Q08–Q14 WARNUNG → Ampel (Tabelle `qualitaet_lauf`)
- Eskalationsstufen Freigabe: Inhaber → Stellvertretung → nichts bestellt
- Eskalationsstufen Fehlschlag: Schranke → Alarm an Inhaber → Rückfall von Hand + Ursache beheben → **neu:** 2 Fehlschläge in Folge → Zeitplan pausieren
- Aus dem Review: Mail «Freigabe nötig» fehlte → seit 29.11. angelegt ✓ · 2 Schwellen doppelt (Python und SQL) → immer beide ändern

**Quelle:** `05-governance.md` Abschnitte 3.1, 3.2, 3.4, 3.5; `04-data-engineering.md` §4, §6, §8

**Sprechtext:**

> Ich habe die Pipeline gebaut und betreue sie. Der Rhythmus ist fest: Jeden Montag um halb acht startet Cloud Scheduler den Lauf, auch wenn niemand daran denkt.
>
> Bei jedem Lauf prüfen vierzehn Prüfungen die Daten. Sieben davon sind FEHLER, zum Beispiel, wenn der Bestand am Stichtag fehlt. Dann schliesst die Schranke, es entsteht kein Entwurf, und eine E-Mail geht raus. Das haben wir mit einem absichtlichen Fehllauf getestet. Die anderen sieben sind WARNUNGEN. Der Entwurf entsteht, und die Ampel zeigt den Mangel.
>
> Die Eskalation hat Stufen. Beim Freigeben ist zuerst der Inhaber dran, bis neun Uhr, dann die Stellvertretung bis elf. Antwortet niemand, wird nichts bestellt, und das steht im Protokoll. Scheitert der Lauf, stoppt die Schranke von selbst. Der Inhaber bekommt den Alarm, die Stellvertretung zählt und bestellt von Hand, und ich suche die Ursache und starte neu. Neu gibt es eine dritte Stufe: Scheitert der Lauf zweimal hintereinander, entscheidet die Projektleitung mit dem Inhaber, den Zeitplan zu pausieren.
>
> Unser Review hat zwei Lücken gefunden. Erstens versprachen unsere älteren Dokumente dem Inhaber eine Mail, wenn eine Freigabe wartet. Gebaut war aber nur der Alarm bei einem Fehlschlag. Diese zweite Mail ist jetzt angelegt. Zweitens stehen zwei Schwellen doppelt, im Python-Code und im SQL. Wer eine ändert, ändert beide und lässt danach den Zahlenvergleich laufen.

**Wortzahl:** 215 Wörter · ca. 1.8 Minuten

---

## Abschnitt 4 · Zugriff, Nachvollziehbarkeit, Datenschutz

**Sprecher:** Person 4 (Analyse/BI)

**Folie:**
- Least Privilege, Ist: `b4c-job-sa` liest den Bucket nur · `b4c-workflow-sa` startet nur `b4c-wochenlauf` · Team: ansehen, abfragen, freigeben, nichts löschen
- Lücke: Workflows Invoker → wer es hat, kann «Inhaber» angeben (R11) · beschlossen: nur Inhaber und Stellvertretung (○ Konten benennen)
- ✓ seit 29.11.: Programmkonten schreiben nur noch im Dataset, nicht im ganzen Projekt
- Nachweise: `freigabe_protokoll` (Rolle, Konto, Zeit, Menge) · `roh_*` mit `lauf_id` · `qualitaet_lauf` · `meta_bereinigung`
- Datenschutz: synthetisch, keine Personendaten · einzige Spur: Konto im Protokoll · Region `europe-west6` (Zürich)
- DSG/DSGVO: heute nicht einschlägig, im Echtbetrieb relevant · CLOUD Act: US-Anbieter, kein pauschaler Zugriff · «nach Vorlesung, nicht juristisch geprüft»
- Betriebsausbau, nicht gebaut: Policy Tags, Row-Level Security, Pseudonymisierung

**Quelle:** `05-governance.md` Abschnitt 4; `prototyp/ANLEITUNG.md` A, B2, D

**Sprechtext:**

> Ich arbeite mit den Ergebnissen, darum spreche ich über Zugriff und Nachvollziehbarkeit. Unser Grundsatz heisst Least Privilege: Jedes Konto bekommt nur, was es braucht. Der Job darf die Dateien im Bucket nur lesen. Das Workflow-Konto darf nur unseren einen Job starten. Teammitglieder können ansehen, abfragen und freigeben, aber nichts löschen.
>
> Eine Schwäche zeigen wir offen. Jede Person mit dem Recht, den Workflow aufzurufen, kann sich beim Freigeben als Inhaber ausgeben. Die Rolle ist nur eine Angabe. Beschlossen ist: Dieses Recht bekommen nur Inhaber und Stellvertretung, sobald ihre Konten feststehen. Schon umgesetzt ist etwas anderes: Unsere Programme dürfen nur noch in unserem Dataset schreiben, nicht mehr im ganzen Projekt.
>
> Nachvollziehbar ist schon vieles. Wer was wann freigegeben hat, steht im Freigabeprotokoll, mit Rolle und Konto. Mit welchen Daten gerechnet wurde, zeigt die Kopie der Rohdaten, die jeder Lauf mit seiner Nummer ablegt. Ganz fälschungssicher ist das Protokoll nicht, das nehmen wir für einen Prototyp in Kauf.
>
> Zum Datenschutz: Die Daten sind synthetisch, es gibt keine Personendaten. Die einzige Spur ist das Konto im Protokoll, und das brauchen wir als Nachweis. DSG und DSGVO sind deshalb heute nicht einschlägig, im Echtbetrieb aber relevant. Alle Fachdaten liegen in Zürich. Google ist ein US-Anbieter, darum ist der CLOUD Act relevant. Er verpflichtet bestimmte Anbieter zur Herausgabe, ist aber kein pauschaler Zugriff. Betroffen wären heute nur synthetische Zahlen. Diese Einordnung stammt aus der Vorlesung, juristisch geprüft haben wir sie nicht.

**Wortzahl:** 235 Wörter · ca. 2.0 Minuten

---

## Abschnitt 5 · KI-gestütztes Red-Team-Review, Fallback, offene Entscheidung

**Sprecher:** Person 5 (Projektleitung, Kontrolle)

**Folie:**
- Überschrift: «KI-gestütztes Red-Team-Review (simuliert)» · «kein Review eines realen Teams»
- Prüfraster: 5 Säulen (Ownership, Policies, Quality & Trust, Transparency, Compliance) · Lineage, Explainability, Auditability
- Ergebnis: 8 Befunde, 2 hoch · stark: Quality & Trust, Lineage · **am schwächsten: Ownership**
- Stand 29.11.: 5 erledigt · 1 teilweise · 2 offen (Formel bewusst, Konten)
- Befundtabelle mit Zeile «Durchgesehen von: ______» (aus `05-governance.md` §5.3)
- Menschliche Verantwortung: System bestellt nie selbst · Inhaber übersteuert jede Menge · Rückfall: Bestellblatt von Hand
- Offene Governance-Entscheidung: **Bestellformel (R13)**: ohne Vorwarnung oft 0, obwohl 280 Snacks pro Woche verkauft werden

**Quelle:** `05-governance.md` Abschnitte 5, 6.1–6.3; `03-risiken.md` R13 und §2

**Sprechtext:**

> Ich übernehme die unabhängige Kontrolle. Ein anderes Team für ein Review hatten wir nicht. Darum haben wir das Review mit KI simuliert. Die KI hat in der Rolle eines externen Teams unser Konzept geprüft, entlang der fünf Säulen der Governance. Das ist kein Review durch ein echtes Team, und so steht es auch im Dokument. Die Befunde muss eine Person aus dem Team durchsehen und abzeichnen.
>
> Das Ergebnis: acht Befunde, zwei davon hoch. Prüfungen und Lineage sind stark. Am schwächsten ist Ownership, also die Frage, wer verbindlich entscheidet. Fünf Befunde haben wir schon behoben, darunter die zwei Lücken von Person 3. Offen bleiben zwei.
>
> Für jeden Fehlerfall haben wir eine Gegenmassnahme, einen Fallback und eine Rolle mit Stopp-Recht. Das System bestellt nie selbst. Jede Menge gibt ein Mensch frei, und der Inhaber kann jede Menge übersteuern. Fällt alles aus, gilt das Bestellblatt von Hand, wie vor dem Projekt.
>
> Eine Entscheidung verhindert heute einen verantwortbaren Einsatz: die Bestellformel. Sie deckt nur die Lücke zur Reserve, nicht den Absatz bis zur nächsten Lieferung. Ohne Vorwarnung schlägt sie oft null vor, obwohl pro Woche 280 Snacks verkauft werden. Und das Bestellblatt im Alarm nutzt dieselbe Formel, der Rückfall erbt also den Fehler. Entscheiden muss das der Inhaber.
>
> Unser Fazit: Der Prototyp ist technisch überwacht. Verantwortbar wird er erst, wenn der Inhaber Formel und Schwellen bestätigt. Vielen Dank.

**Wortzahl:** 224 Wörter · ca. 1.9 Minuten

---

## Zusammenfassung Zeit

| Abschnitt | Sprecher | Wörter | Minuten |
|---|---|---|---|
| Abschnitt 1 · Wer entscheidet? Unser Operating Model | Person 1 (Projektleitung) | 226 | 1.9 |
| Abschnitt 2 · RACI und Schwellen: wer legt fest, wer entscheidet | Person 2 (Domänenexpertise) | 238 | 2.0 |
| Abschnitt 3 · Rhythmus, Prüfungen, Monitoring, Eskalation | Person 3 (Data Engineering) | 215 | 1.8 |
| Abschnitt 4 · Zugriff, Nachvollziehbarkeit, Datenschutz | Person 4 (Analyse/BI) | 235 | 2.0 |
| Abschnitt 5 · KI-gestütztes Red-Team-Review, Fallback, offene Entscheidung | Person 5 (Projektleitung, Kontrolle) | 224 | 1.9 |
| **Summe** | 5 Personen | **1138** | **9.5** |

**1138 von höchstens 1200 Wörtern**, Reserve 62 Wörter (etwa 31 Sekunden) für Folienwechsel und Übergaben.

Gezählt wird jedes Wort im Sprechtext (Zitatblock), Zahlen und Abkürzungen als je ein Wort. Minuten = Wörter ÷ 120.

---

## Erwartbare Fragen (nicht in den 1200 Wörtern)

| Frage | Kurze Antwort |
|---|---|
| Ist ein Review mit KI überhaupt ein Review? | Es ersetzt das fehlende andere Team und ist als simuliert gekennzeichnet. Jeder Befund verweist auf eine Datei im Ordner und lässt sich nachprüfen. Ein echtes Review durch ein anderes Team wäre besser. Darum muss eine Person die Befunde abzeichnen. |
| Warum ist der Inhaber fast überall A? | Er ist bei B4C Data Owner und KPI Owner, und in einem Kleinbetrieb gibt es niemanden darüber. Den Engpass haben wir erkannt (Befund B6) und eine Stellvertretung festgelegt: die Schichtleitung an der Theke. |
| Habt ihr die Rechte angepasst? | Teilweise. Seit 29.11. schreiben die Programmkonten nur noch im Dataset, ein Testlauf danach war erfolgreich. Workflows Invoker nur für Inhaber und Stellvertretung ist beschlossen und wird umgesetzt, sobald deren Konten feststehen (`05-governance.md` §4.2). |
| Gilt das DSG wirklich nicht? | Für die Fachdaten nicht, sie sind synthetisch. Das Konto im Protokoll ist eine Personenangabe und bleibt bewusst als Nachweis drin. Juristisch geprüft ist das nicht; vor einem Echtbetrieb wird es neu beurteilt. |
| Warum die Bestellformel und nicht die Schwellen als offene Entscheidung? | Die meisten Schwellen erzeugen nur Hinweise und lassen sich im 4-Wochen-Test auswerten. Die Formel bestimmt direkt jede Menge, auch im Rückfall von Hand. |
| Wo bleibt die AI Governance? | Wir haben kein Modell, darum entfallen Model Owner, Bias und Drift. Im Ausblick könnte `gemini-3.8-flash` über die BigQuery-Verbindung `vertex-ai` Vorwarnungs-Mails lesen. Dann gilt: Das Modell liest, die Regel entscheidet. Vorher bräuchte es einen Model Owner und eine Stichprobe (`05-governance.md` §6.4). |
