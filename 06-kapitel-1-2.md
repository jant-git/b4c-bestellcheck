# 06 · Kapitel 1 + 2 auf dem Bestell-Check B4C

> **Auftrag (ab 30.11.2026):** Kapitel 1 (Daten rein, wiederholbar) und Kapitel 2 (Von den Rohdaten zur Antwort, jede Woche) auf dem eigenen Projekt umsetzen, mit dem Exkurs zu dbt als Hintergrund. Kapitel 3–5 sind optional und bewusst nicht Teil davon.
> **Grundlage:** `docs/LEKTION-1.md`, `docs/LEKTION-2.md` und `docs/EXKURS-DBT.md` in der Fassung des Kurs-Repos vom 30.11.2026.
> **B4C ist fiktiv, alle Daten sind synthetisch.**
> Dieses Dokument ist die Inhaltsquelle für die Folien. Jeder Abschnitt 2–7 wird eine Folie.

## 1 In drei Sätzen

1. Die Bausteine aus Kapitel 1 und 2 laufen bei B4C seit SW11 in der Cloud: ein Job lädt die Rohdaten unverändert, dbt baut daraus das Sternschema, 14 Tests bilden die Qualitätsschranke, ein Workflow verbindet alles, ein Zeitplan startet ihn, und ein Alarm meldet Fehlschläge.
2. Heute Morgen (30.11.2026, 07:30) ist der Lauf zum ersten Mal von selbst gestartet und ohne Fehler durchgelaufen. Er hat dasselbe Ergebnis geliefert wie die drei Läufe davor mit denselben Daten.
3. An zwei Stellen weichen wir vom Kurs ab, mit Absicht: Kopie pro Lauf statt Partition pro Version, und dbt-Tests statt eines Dataplex-Scans.

## 2 Die Pipeline auf einen Blick

```mermaid
flowchart LR
    SCH["Cloud Scheduler<br/>b4c-montag · Mo 07:30<br/>K1 · K2"] -.startet.-> WF
    CSV[("Bucket<br/>5 CSV, synthetisch<br/>K1")] --> L
    subgraph WF["Workflow b4c-bestellcheck · K2"]
        L["Job b4c-wochenlauf · laden<br/>roh_* mit lauf_id<br/>K1"] --> T["Job b4c-wochenlauf · transformieren<br/>dbt: stg_* → dim_*/fakt_*<br/>K2 + Exkurs"]
        T --> P["14 dbt-Tests<br/>Q01–Q14<br/>K1 · K2"]
        P --> Q{"Schranke<br/>0 FEHLER?"}
        Q -- ja --> E["Entwurf + Freigabe<br/>(B4C, über den Kurs hinaus)"]
        Q -- nein --> X["Stopp"]
    end
    X --> M["E-Mail-Alarm<br/>K2"]
    WF -. scheitert .-> M
```

K1 = Kapitel 1, K2 = Kapitel 2. Die Freigabe durch einen Menschen ist B4C-eigen (Governance, 05).

## 3 Kapitel 1 «Daten rein, wiederholbar»: abgeglichen

| Baustein im Kurs | Kurs (GTFS-Fahrplan) | B4C | Stand |
|---|---|---|---|
| Quelle | GTFS-Zip vom Publisher, Mo und Do neu | 5 Erfassungslisten als CSV im Bucket `b4c-bestellcheck-hs26-daten` | ✅ |
| Original unverändert behalten | Zip und Dateien im Bucket, pro Version | CSV bleiben im Bucket. Zusätzlich landet jede Zeile als Text unverändert in `roh_*` | ✅ |
| Ein Job lädt | Cloud-Run-Job `ingest-gtfs` | Cloud-Run-Job `b4c-wochenlauf`, Modus `laden` | ✅ |
| Identitäten mit wenig Rechten | `ingest-sa`, `scheduler-sa` | `b4c-job-sa`: Bucket nur lesen, schreiben nur im Dataset. `b4c-workflow-sa`: startet nur unseren Job, auch für den Zeitplan | ✅ ein Konto weniger |
| Bauen und deployen | Cloud Build, Artifact Registry | gleich: `gcloud run jobs deploy --source`, Repository `cloud-run-source-deploy` | ✅ |
| Eine Ablage pro Version | eine Partition pro Fahrplan-Version, verfällt nach 90 Tagen | eine Kopie pro Lauf, erkennbar an `lauf_id`. Aufbewahrung 13 Monate (Regel aus 05) | ✅ Variante |
| Zeitplan | Mo und Do 11:00 | Mo 07:30, Zeitplan `b4c-montag` | ✅ |
| Derselbe Lauf zweimal | dieselbe Version zweimal geladen, gleiche Zeilenzahlen | dieselben Daten (Stichtag 16.11.) 4× gerechnet, 4× derselbe Entwurf | ✅ |
| Rohdaten prüfen | Dataplex-Scan `trips-quality`, 5 Regeln | 14 dbt-Tests, siehe Abschnitt 6 | ⚠️ bewusst anders |

**Warum «Kopie pro Lauf» statt «Partition pro Version»:** Unsere Listen haben keine Versionsnummer wie der Fahrplan. Erkennbar ist nur der Lauf, der sie geladen hat. Darum hängt `laden` an und überschreibt nichts, und dbt liest nur die Zeilen mit der eigenen `lauf_id`. Die Wirkung ist dieselbe wie im Kurs: Ein Lauf ändert nie die Daten eines anderen, und jedes Ergebnis lässt sich auf seine Rohdaten zurückführen.

## 4 Kapitel 2 «Von den Rohdaten zur Antwort, jede Woche»: abgeglichen

| Baustein im Kurs | Kurs | B4C | Stand |
|---|---|---|---|
| Mehrere Versionen nebeneinander | 2 Fahrplan-Versionen in `raw` | 9 Läufe nebeneinander in `roh_*` | ✅ |
| Transformation mit dbt | aus `transform/SPEC.md` erzeugt | aus den Regeln R1–R5 des MVP und der Python-Fassung `bereinigen.py` übersetzt. Kontrolle: alle 7 Tabellen Zeile für Zeile gleich wie vorher (186 Zeilen) | ✅ |
| Als Job deployen | eigener Job `transform-gtfs` mit `transform-sa` | derselbe Job, zweiter Modus `transformieren` | ✅ weniger Teile |
| Die Antwort | `marts.trips_per_route_day` | `bestellentwurf`: Menge, Ampel, Begründung pro Produkt | ✅ |
| Die Antwort prüfen | eine Zeile von Hand nachrechnen | gleiche Daten → gleicher Entwurf (Abfrage 8), Bereinigungsprotokoll `meta_bereinigung` (Abfrage 9) | ✅ |
| Workflow mit Qualitätsschranke | Ingest → Scan → nur bei bestandenem Scan transformieren | `b4c-bestellcheck`: laden → dbt mit Tests → nur bei 0 FEHLER ein Entwurf | ✅ |
| Zeitplan startet den Workflow | `gtfs-pipeline-schedule` | `b4c-montag` | ✅ |
| Alarm | E-Mail, wenn Job oder Workflow scheitert | E-Mail bei Fehlschlag (2 Bedingungen) mit Rückfall «Bestellblatt von Hand», dazu Hinweis «Freigabe nötig» | ✅ |

## 5 dbt bei uns: die Begriffe aus dem Exkurs

**Der Graph.** dbt liest aus `source()` und `ref()`, in welcher Reihenfolge es baut. Scheitert ein Schritt, baut es nichts, was darauf aufbaut.

```mermaid
flowchart LR
    subgraph S["Sources · schreibt der Job"]
        R1[roh_strichliste]; R2[roh_bestand_montag]; R3[roh_lieferungen]; R4[roh_verderb]; R5[roh_vorwarnungen]
    end
    SEED[["Seed<br/>dim_produkt.csv"]]
    subgraph ST["Stufe 1 · Staging"]
        G1[stg_strichliste]; G2[stg_bestand]; G3[stg_lieferungen]; G4[stg_verderb]; G5[stg_vorwarnungen]
    end
    subgraph MA["Stufe 2 · Sternschema"]
        D[dim_datum]; F1[fakt_strichliste]; F2[fakt_bestand]; F3[fakt_lieferung]; F4[fakt_verderb]; F5[fakt_vorwarnung]
    end
    R1 --> G1; R2 --> G2; R3 --> G3; R4 --> G4; R5 --> G5
    SEED --> G1 & G2 & G3 & G4
    G1 --> D & F1; G2 --> F2; G3 --> F3; G4 --> F4; G5 --> F5
    MA --> T{{"14 Tests Q01–Q14"}}
```

| Begriff im Exkurs | Bei B4C | Wo |
|---|---|---|
| dbt-Modell (Abfrage, Konfiguration, Eigenschaften, Abhängigkeiten) | 12 Modelle, z. B. `stg_strichliste`: Abfrage in der SQL-Datei, Konfiguration in `dbt_project.yml`, Beschreibung in `beschreibung.yml`, Abhängigkeiten aus `source()` und `ref()` | `prototyp/job/transform/models/` |
| `source()` | die 5 Rohtabellen `roh_*`. dbt baut sie nicht, der Job schreibt sie | `models/quellen.yml` |
| `ref()` | z. B. `fakt_bestand` liest `ref('stg_bestand')` | jede Datei in `stufe2_sternschema/` |
| Seed | die Produktliste mit Plan-Absatz, Grundlage für R1 | `seeds/dim_produkt.csv` |
| Variable | `lauf_id` und `stichtag`. Der Workflow übergibt sie bei jedem Lauf | `dbt_project.yml`, `job/main.py` |
| Materialisierung | überall `table`, bei jedem Lauf ganz ersetzt, wie im Kurs. Die Geschichte liegt in `roh_*` und `bestellentwurf`, darum braucht es kein `incremental` | `dbt_project.yml` |
| Schichten | Staging = `stg_*` (Typen, R1 Namen, R2 Doppelte). Marts = Sternschema `dim_*`/`fakt_*` (R3–R5). Eine eigene Intermediate-Schicht gibt es nicht: Die Fachlogik ist kurz und steht direkt in den Sternschema-Tabellen | Ordner `stufe1_aufbereitet/`, `stufe2_sternschema/` |
| Tests | 14 eigene Tests (singular), eine SQL-Datei pro Prüfung. 7 mit `severity: error` (stoppt), 7 mit `warn` (meldet) | `tests/q01_…sql` bis `q14_…sql` |
| Profil, Target | ein Target, Dataset `b4c_bestellcheck`, Kostenbremse 1 GB pro Abfrage | `profiles.yml` |

**Anders als im Kurs:** Alle Schichten liegen in einem Dataset, der Name zeigt die Schicht (`stg_`, `dim_`, `fakt_`). Im Kurs ist jede Schicht ein eigenes Dataset. Für 12 kleine Tabellen und die Produktliste reicht ein Dataset, und die Rechte bleiben an einer Stelle. Den Bestellentwurf selbst rechnet weiterhin Python (`regeln.py`): dbt bereitet die Daten auf, `regeln.py` entscheidet.

## 6 Warum kein Dataplex-Scan (eine Folie)

Im Kurs prüft ein Dataplex-Scan die Rohdaten, und der Workflow transformiert nur, wenn der Scan besteht. Bei uns übernehmen die dbt-Tests diese Schranke.

| | Dataplex-Scan (Kurs) | dbt-Tests (B4C) |
|---|---|---|
| Wo stehen die Regeln? | YAML-Datei plus eigener Dienst in der Cloud | im dbt-Projekt neben dem SQL, das sie prüfen |
| Wann laufen sie? | eigener Schritt vor der Transformation | im selben `dbt build`, direkt nach jeder Tabelle |
| Was prüfen sie? | eine Tabelle (`raw.trips`) | Rohdaten (Q11), aufbereitete Daten und Regeln über mehrere Tabellen (Q06, Q14) |
| Zusätzlich nötig | Dienst `dataplex`, Recht `dataScanEditor` für das Workflow-Konto | nichts |

**Begründung in einem Satz:** Ein zweiter Ort für Regeln brächte uns keine Prüfung, die wir nicht schon haben, aber einen Dienst und ein Recht mehr. Die Idee aus dem Kurs, «nur geprüfte Daten werden zur Antwort», ist erfüllt: Ohne 0 FEHLER entsteht kein Entwurf (nachgewiesen am Lauf `27260af6`, Q06).

**Was wir dafür aufgeben:** Die Ergebnisse stehen nicht in der Dataplex-Ansicht der Console, sondern in unserer Tabelle `qualitaet_lauf` (Abfrage 6). In einer grossen Firma mit vielen Pipelines wäre ein zentrales Werkzeug sinnvoller (Dataplex, Great Expectations, Soda).

## 7 Nachweis: der Lauf von heute Morgen

Am Montag, 30.11.2026, hat der Zeitplan den Workflow zum ersten Mal gestartet, ohne dass jemand zugesehen hat.

| Was | Ergebnis |
|---|---|
| Lauf | `3f7f55d7`, gestartet 07:30 von `b4c-montag`, Status **SUCCEEDED** |
| Rohdaten-Kopie | eigene Kopie: 93 Zeilen Strichliste, 16 Bestand, 32 Lieferungen, 16 Verderb, 2 Vorwarnungen (159 Zeilen) |
| 14 Prüfungen | **0 FEHLER**, 11 OK, 3 WARNUNG: Q08 Strichliste lückenhaft, Q10 Vorwarnung zu spät, Q11 Produktname unsauber. Die Schranke ist offen |
| Entwurf (Stichtag 16.11.) | Chips 38, Cookies 23, Muesliriegel 50, Nuesse 26, alle «Freigabe nötig» |
| Wiederholbar | 4 Läufe mit Stichtag 16.11. ergeben pro Produkt genau ein Ergebnis: gleiche Menge, Ampel und Begründung |
| Freigabe | Niemand hat freigegeben. Um 11:01 lief die Frist ab: «nichts bestellt, Inhaber anrufen». So steht es im Governance-Konzept (05): Das System bestellt nie selbst |

**Selbst nachsehen:** Console → Workflows → `b4c-bestellcheck` → Ausführungen. In BigQuery die Abfragen 6, 7 und 8 aus `prototyp/abfragen.sql`.

## 8 Ablauf der Präsentation (02.12.2026, etwa 6½ Minuten)

Folien: [`praesentation/B4C Kapitel 1+2 2026-12-02.pptx`](praesentation/), Sprechtext pro Folie in den Notizen. Wer welche Folie spricht, legt das Team fest.

Die Präsentation stellt **unser Projekt** vor und folgt dabei dem Weg der Daten. Die Kapitel 1 und 2 geben den Aufbau vor. Die Abweichungen vom Kurs stehen gebündelt auf einer Folie (8). Der Abgleich Baustein für Baustein (Abschnitte 3 und 4) bleibt Nachschlagewerk für Fragen.

| # | Folie | Aussage | Zeit |
|---|---|---|---|
| 1 | Titel | Jeden Montag ein Bestellvorschlag, ohne dass jemand etwas anstösst | 0:25 |
| 2 | Unser Projekt | Frage des Inhabers, 5 Listen rein, Entwurf raus | 0:50 |
| 3 | So läuft ein Montag (Abschnitt 2) | 5 Schritte in Google Cloud, markiert nach Kapitel | 0:40 |
| 4 | Kapitel 1 bei uns (Abschnitt 3) | Listen unverändert, pro Lauf abgelegt, wenig Rechte, aus dem Repo gebaut | 0:50 |
| 5 | Kapitel 2 bei uns (Abschnitt 4) | Workflow mit Schranke, Zeitplan, Alarm, gleiches Ergebnis wie vorher | 0:50 |
| 6 | Unser dbt-Projekt (Abschnitt 5) | Sources → Staging → Sternschema, Seed, 14 Tests | 1:00 |
| 7 | Nachweis 30.11. (Abschnitt 7) | 07:30 von selbst, 0 FEHLER, 4× dasselbe Ergebnis | 0:50 |
| 8 | Wo wir vom Kurs abweichen (Abschnitt 6) | Kopie pro Lauf, ein Job mit zwei Modi, dbt-Tests statt Dataplex | 0:40 |
| 9 | Fazit | B4C ist nach Kapitel 1 und 2 gebaut und läuft von selbst | 0:25 |
| A | Anhang: 14 Prüfungen, Begriffe | nur bei Fragen | – |

**Live zeigen (optional, 1 Minute):** Workflow-Ausführung von heute in der Console, danach `prototyp/job/transform/models/stufe1_aufbereitet/stg_strichliste.sql` mit `source()` und `ref()`.

## 9 Bewusst nicht gemacht

- **Kapitel 3–5** (Sprachmodell, Agent zur Fehlersuche, Infrastructure as Code): laut Auftrag optional, aus Zeitgründen weggelassen.
- **Dataplex-Scan:** begründet in Abschnitt 6.
- **Neue Cloud-Teile:** keine. Für diesen Auftrag wurde in der Cloud nichts angelegt oder geändert. Es liefen nur Lese-Abfragen auf eigene Tabellen.
