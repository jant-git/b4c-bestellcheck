# Projektkontext (temporär): Episode 22, BI & AI Governance

Quelle: ZHAW Business Intelligence HS 2026, Hitz & Pechtor, Vorlesung vom 23./25./26.11.2026, Folien 19 bis 33.
Zweck dieser Datei: Fachlicher Rahmen für das Wochen-Deliverable "Operations- und Governance-Konzept mit Monitoring und Verantwortlichkeiten" für die bestehende GCP Data Engineering Pipeline.

---

## 1. Kernidee der Episode

- **Leitfrage:** Who decides, who controls, who monitors and who intervenes?
- **Ausgangsproblem:** Technisch korrekt heisst nicht vertrauenswürdig. Beispiele aus der Vorlesung:
  - Pipeline liefert täglich Daten, aber zwei Dashboards zeigen unterschiedliche Umsätze.
  - Ein AI-Modell liefert plausible Vorhersagen, deren Einsatz niemand freigegeben hat.
- **Ohne Governance fehlen:** verbindliche Definitionen, Zuständigkeiten, Eskalationswege.
- **Abschlussaussage:** Ein Datenprodukt ist nie nur ein technisches Artefakt, sondern auch eine rechtliche und organisatorische Verantwortung.
- **Brücke aus Episode 21:** Das Produkt ist zuverlässig, überwacht und kosteneffizient. Offen bleibt: Dürfen wir es betreiben, und wer ist verantwortlich?

Lernziele:
1. Governance als Steuerung von BI- und AI-Datenprodukten erklären.
2. Ownership, Decision Rights und Kontrollen konkret zuordnen.
3. BI Governance und AI Governance vergleichen.
4. Für das eigene Datenprodukt ein minimales Governance-Modell entwerfen.

## 2. Theoretischer Rahmen: Integral GRC (Racz et al., 2010)

Dreieck aus **Governance**, **Risk Management** und **Compliance**, integriert, ganzheitlich und organisationsweit.

| Element | Inhalt |
|---|---|
| Governance | interne Policies, Strategie |
| Risk Management | Risikoappetit |
| Compliance | externe Vorschriften |
| Dimensionen | Strategy, Processes, People, Technology |
| Ziel | ethisch korrektes Verhalten, höhere Effizienz und Effektivität |

## 3. Fünf Säulen der Governance (Ladley, 2019; NIST AI RMF, 2023)

"Steuerung statt reine Compliance."

| Säule | Inhalt |
|---|---|
| Ownership | Verantwortung, Entscheidungsrechte |
| Policies | Standards, Freigaben |
| Quality & Trust | KPI-Qualität, Modellgüte |
| Transparency | Lineage, Explainability |
| Compliance | Risiken, rechtliche Grenzen |

Diskussionsfrage für das Projekt: Welche Säule ist im eigenen Datenprodukt am schwächsten?

## 4. Governance Framework: vier Bausteine (ISO/IEC 38505-1; Khatri & Brown, 2010)

| Baustein | Leitfrage |
|---|---|
| Policies | Welche Nutzung ist grundsätzlich erlaubt oder untersagt? |
| Standards | Welche Mindestqualität und Dokumentation sind erforderlich? |
| Decision Rights | Wer darf Kennzahlen, Datenzugriffe und Modelle freigeben? |
| Controls | Wie wird Einhaltung nachgewiesen und überprüft? |

**Kernaussage:** Governance ist ein System überprüfbarer Entscheidungen, nicht nur eine Sammlung von Regeln.

## 5. Rollen: Ownership und Accountability (DAMA-DMBOK; Ladley)

| Rolle | Verantwortet |
|---|---|
| Data Owner | Zweck und Regeln der Datennutzung |
| KPI Owner | Definition und Freigabe von Kennzahlen |
| Model Owner | Evaluation und Betrieb von Modellen |
| Risk / Compliance | Kontrollen und Eskalation |
| BI Lead (aus Decision-Rights-Beispiel) | Was im Dashboard publiziert wird |

**Wichtige Unterscheidung:** Der Owner trägt die fachliche Verantwortung. Technische Umsetzung (z. B. Data Engineer) und unabhängige Kontrolle können bei anderen Rollen liegen. Das ist direkt relevant für die RACI-Matrix: Owner = **A**, Umsetzung = **R**, Kontrolle = **C/I** bzw. separate Kontrollrolle.

### Decision Rights in der Praxis (Beispiel Customer Analytics)

| Rolle | Entscheidungsfrage |
|---|---|
| Data Owner | Dürfen Kundendaten für diesen Zweck verwendet werden? |
| KPI Owner | Was zählt verbindlich als aktiver Kunde? |
| BI Lead | Welche Kennzahl wird im Dashboard publiziert? |
| Model Owner | Wann ist eine Vorhersage ausreichend evaluiert für den Einsatz? |
| Risk / Compliance | Welche zusätzlichen Kontrollen sind erforderlich? |

Übungsfrage: Wer darf einen neuen Churn Score für den Vertrieb freigeben? (Antwort ist eine geteilte Entscheidung: Model Owner bestätigt Güte, Data Owner den Zweck, Risk/Compliance die Kontrollen; die fachliche Freigabe braucht einen klar benannten Accountable.)

## 6. BI Governance vs. AI Governance

| Gemeinsame Basis | BI Governance | AI Governance |
|---|---|---|
| Datenbasis, Pipelines, BigQuery, Qualität, Zugriff | KPI Owner, Semantik, Lineage | Model Owner, Bias, Drift, Human Oversight |

**Kernaussage:** AI Governance erweitert BI Governance um Modellgüte, Bias, Drift, Erklärbarkeit und Human Oversight.

### BI Governance: Trusted Metrics (Beispiel Revenue Dashboard)
- **KPI Definition:** Brutto oder netto? Welcher Zeitraum?
- **Single Source of Truth:** Wer genehmigt die verbindliche Definition?
- **Data Lineage:** Herkunft der Werte und ausgeführte Transformationen.
- **Quality Controls:** Aktualität, Vollständigkeit, Konsistenz.
- Ohne definierte Kennzahlen kann auch ein technisch korrektes Dashboard irreführend sein.

### AI Governance: Responsible Models (Beispiel Churn Prediction; NIST AI RMF und GenAI Profile)
- **Evaluation:** Für welche Population, mit welchen Metriken geeignet?
- **Fairness:** Unterscheiden sich Fehlerquoten systematisch zwischen Gruppen?
- **Explainability:** Sind Grenzen und wesentliche Einflussfaktoren erklärbar?
- **Monitoring:** Ab wann führen Drift oder Qualitätsverlust zu einer Überprüfung?
- **Human Oversight:** Wer darf die Modellentscheidung übersteuern?

## 7. Trust and Transparency: drei verschiedene Fragen

| Konzept | Frage |
|---|---|
| Lineage | Wie ist ein Datenwert entstanden? |
| Explainability | Wie lässt sich ein Modellresultat sinnvoll interpretieren? |
| Auditability | Können Änderungen, Freigaben und Zugriffe später überprüft werden? |

Projektfrage: Welche Nachweise braucht das Datenprodukt, damit eine andere Person es verantwortungsvoll nutzen kann?

## 8. Governance Controls: Kontrollzyklus (Google Cloud IAM, 2025; NIST, 2023)

Vom Regelwerk zum laufenden Prozess:

1. **Define:** Zweck, Rollen, Kriterien
2. **Approve:** Freigabe und Zugriffsrechte
3. **Monitor:** Qualität, Drift, Nutzung
4. **Respond:** Eskalation, Korrektur

Praxisbeispiele aus der Vorlesung: IAM-Rollen, dokumentierte KPI-Definition, Model Card, Freigabeprotokoll, Datenqualitätsprüfung, Audit Log.

## 9. Regulatory Guardrails

"Gesetze sind Leitplanken, nicht das Governance-Modell."

| Rechtsrahmen | Relevanz laut Vorlesung |
|---|---|
| Schweizer DSG (SR 235.1, in Kraft seit 1.9.2023) | Anforderungen bei Bearbeitung von Personendaten |
| EU-DSGVO (2016/679) | Datenschutzpflichten, soweit räumlicher und sachlicher Anwendungsbereich eröffnet |
| US CLOUD Act (2018) | bestimmte Herausgabepflichten erfasster US-Dienstanbieter, **kein pauschaler Zugriff** |
| EU AI Act (2024/1689) | risikobasierte Pflichten für bestimmte AI-Systeme, abhängig von Rolle, Use Case und zeitlicher Geltung |

Governance-Frage: Welche konkreten Policies, Rollen und Kontrollen folgen aus den jeweils anwendbaren Regeln?
Hinweis für GCP: Der CLOUD Act ist relevant, weil Google ein US-Anbieter ist. Im Konzept sachlich einordnen (Datenstandort/Region, Art der Daten), nicht dramatisieren.

## 10. Governance Challenge (Übungsformat der Vorlesung)

Minimales Governance-Modell für das eigene Datenprodukt:
- **Benennen:** Data Owner, KPI Owner, ggf. Model Owner.
- **Definieren:** eine verbindliche Kennzahl oder Modellanforderung.
- **Festlegen:** eine Freigabeentscheidung und eine überprüfbare Kontrolle.
- **Prüfen:** ein relevantes Risiko und eine mögliche rechtliche Leitplanke.
- **Debrief:** Welche offene Governance-Entscheidung verhindert heute einen verantwortbaren Einsatz?

## 11. Key Takeaways

- BI Governance macht Daten, Kennzahlen und Reports vertrauenswürdig.
- AI Governance erweitert dies auf Modelle, Vorhersagen und AI-gestützte Entscheidungen.
- Governance macht Verantwortlichkeiten, Entscheidungsrechte und Kontrollen explizit.

---

## 12. Mapping auf das Deliverable

Ableitung für die Umsetzung (nicht aus den Folien, sondern Anwendung der Konzepte auf die Arbeitsschritte):

| Arbeitsschritt | Konzepte aus Episode 22 | Konkrete Umsetzung im GCP-Projekt |
|---|---|---|
| Operating Model | Vier Bausteine (Policies, Standards, Decision Rights, Controls); Kontrollzyklus Define/Approve/Monitor/Respond | Operating Model entlang des Zyklus strukturieren; je Phase Verantwortliche und Artefakte nennen |
| RACI-Matrix | Rollen aus Abschnitt 5; Trennung fachliche Verantwortung vs. Umsetzung vs. unabhängige Kontrolle | Zeilen: Aktivitäten (KPI-Definition, Pipeline-Änderung, Zugriffsfreigabe, Modell-Release, Incident-Eskalation, Löschanfragen). Spalten: Data Owner, KPI Owner, Model Owner, BI Lead, Data Engineer, Risk/Compliance. Pro Zeile genau ein A |
| Rhythmus, Qualitätskontrollen, Schwellenwerte, Monitoring, Eskalation | Quality & Trust, Monitor/Respond, Drift-Schwellen (AI), Freshness/Vollständigkeit/Konsistenz (BI) | Episode 21 liefert die operative Seite (Five Signals of Data Health, Service Levels, Incident Management). Hier ergänzen: wer Schwellen festlegt (Decision Right) und wer bei Verletzung entscheidet (Eskalationsweg mit Rollen) |
| Rollenbasiertes Zugriffs- und Datenschutzkonzept | Approve-Phase, IAM als Control, DSG/DSGVO, Data Owner entscheidet über Zweck | Rollen auf GCP IAM-Rollen mappen (Least Privilege, BigQuery Dataset-/Tabellenrechte, ggf. Policy Tags / Column-Level Security, Row-Level Security, Pseudonymisierung). Cloud Audit Logs als Nachweis (Auditability). Datenstandort/Region dokumentieren |
| Failure Mode Review / Red-Team-Review durch anderes Team | Leitfrage "who intervenes?"; Säulen als Prüfraster; offene Governance-Entscheidung aus Debrief | Review-Team prüft entlang der fünf Säulen und der drei Transparenzfragen. Typische Failure Modes: widersprüchliche KPI-Definitionen, nicht freigegebene Modellnutzung, stille Datenfehler, zu breite Zugriffe, fehlender Owner |
| Gegenmassnahmen, Fallback, menschliche Verantwortung | Respond-Phase, Human Oversight (wer darf übersteuern), Model Card, Freigabeprotokoll | Pro Failure Mode: Gegenmassnahme, Fallback (z. B. letzter validierter Stand, Dashboard-Warnhinweis), benannte Person mit Übersteuerungs- bzw. Stopp-Recht |

### Checkliste für das Konzept
- [ ] Jede Kennzahl hat eine dokumentierte Definition und einen KPI Owner.
- [ ] Jede Freigabe (Daten, KPI, Zugriff, Modell) hat genau eine accountable Rolle.
- [ ] Jede Kontrolle ist überprüfbar (Nachweis: Log, Check, Protokoll).
- [ ] Lineage, Explainability (falls AI-Komponente) und Auditability sind adressiert.
- [ ] Anwendbare Rechtsrahmen sind geprüft und in konkrete Policies übersetzt.
- [ ] Human Oversight und Eskalationsweg sind namentlich bzw. rollenbasiert festgelegt.

## Referenzen (aus der Vorlesung)
- DAMA International (2017). DAMA-DMBOK, 2nd ed.
- Khatri, V. & Brown, C. V. (2010). Designing Data Governance. CACM 53.
- Ladley, J. (2019). Data Governance, 2nd ed.
- ISO/IEC 38505-1:2017. Governance of data.
- NIST (2023). AI RMF 1.0 (NIST AI 100-1); NIST (2024). GenAI Profile (NIST AI 600-1).
- Racz, N., Weippl, E. & Seufert, A. (2010). Integrated GRC frame of reference.
- Reis, J. & Housley, M. (2022). Fundamentals of Data Engineering.
- Google Cloud (2025). IAM Documentation.
- DSG (SR 235.1), DSGVO (EU 2016/679), EU AI Act (EU 2024/1689), US CLOUD Act (2018).
