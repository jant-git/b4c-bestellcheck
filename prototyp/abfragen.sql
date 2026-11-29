-- Vorzeige-Abfragen für die Präsentation (BigQuery-Konsole, Projekt b4c-bestellcheck-hs26, Location europe-west6).
-- Nur eigene Tabellen, je wenige KB. DATEN SYNTHETISCH.

-- 1 Sternschema: Fakt Bestand mit den Dimensionen Produkt und Datum -> Reichweite (Q-01)
SELECT d.woche_ab, p.produkt, p.plan_absatz_woche, f.bestand, f.bestand_status, f.unterwegs,
       ROUND((f.bestand + f.unterwegs) / p.plan_absatz_woche, 2) AS reichweite_wochen
FROM `b4c-bestellcheck-hs26.b4c_bestellcheck.fakt_bestand` f
JOIN `b4c-bestellcheck-hs26.b4c_bestellcheck.dim_produkt` p USING (produkt)
JOIN `b4c-bestellcheck-hs26.b4c_bestellcheck.dim_datum` d USING (datum)
ORDER BY d.woche_ab, p.produkt;

-- 2 Qualitätsschranke pro Lauf
SELECT lauf_id, ergebnis, COUNT(*) AS pruefungen
FROM `b4c-bestellcheck-hs26.b4c_bestellcheck.qualitaet_lauf`
GROUP BY lauf_id, ergebnis ORDER BY lauf_id, ergebnis;

-- 3 Bestellentwurf (Stufe vorbereiten): Menge, Ampel, Obergrenze, Begründung
SELECT lauf_id, produkt, menge_vorschlag, ampel, obergrenze, reichweite_wochen, entscheidregel, begruendung
FROM `b4c-bestellcheck-hs26.b4c_bestellcheck.bestellentwurf`
ORDER BY erstellt_um, produkt;

-- 4 Freigabeprotokoll (wer, wann, was): Lauf 1 ohne Antwort -> Eskalation, Lauf 2 Freigabe durch den Inhaber
--   Status beim Doppelpunkt geteilt, damit er in der Konsole ganz lesbar ist (Folge = was danach passiert).
SELECT SUBSTR(lauf_id, 1, 8) AS lauf, produkt, menge_vorschlag AS vorschlag, menge_freigegeben AS freigegeben,
       rolle, konto, FORMAT_TIMESTAMP('%d.%m. %H:%M', zeitpunkt, 'Europe/Zurich') AS um,
       SPLIT(status, ': ')[SAFE_OFFSET(0)] AS status, SPLIT(status, ': ')[SAFE_OFFSET(1)] AS folge
FROM `b4c-bestellcheck-hs26.b4c_bestellcheck.freigabe_protokoll`
ORDER BY zeitpunkt, produkt;

-- 5 Bestellmail-Entwurf: wird nie versendet
SELECT lauf_id, versendet, text FROM `b4c-bestellcheck-hs26.b4c_bestellcheck.bestellmail_entwurf`;

-- ============================================================ ab SW11: Data Engineering
-- 6 Automatisierte Prüfungen: Ergebnis von Q01–Q14 im neuesten Lauf (FEHLER stoppt, WARNUNG wird gemeldet)
SELECT SUBSTR(lauf_id, 1, 8) AS lauf, stichtag, pruefung, dimension, ergebnis, zeilen, regel
FROM `b4c-bestellcheck-hs26.b4c_bestellcheck.qualitaet_lauf`
WHERE lauf_id = (SELECT lauf_id FROM `b4c-bestellcheck-hs26.b4c_bestellcheck.qualitaet_lauf` ORDER BY zeitpunkt DESC LIMIT 1)
ORDER BY pruefung;

-- 7 Wiederholbarkeit: Jeder Lauf legt seine eigene Kopie der Rohdaten ab, nichts wird überschrieben
SELECT SUBSTR(lauf_id, 1, 8) AS lauf, FORMAT_TIMESTAMP('%d.%m. %H:%M', MIN(geladen_um), 'Europe/Zurich') AS geladen,
       tabelle, COUNT(*) AS zeilen
FROM (
  SELECT 'roh_strichliste' AS tabelle, lauf_id, geladen_um FROM `b4c-bestellcheck-hs26.b4c_bestellcheck.roh_strichliste`
  UNION ALL SELECT 'roh_bestand_montag', lauf_id, geladen_um FROM `b4c-bestellcheck-hs26.b4c_bestellcheck.roh_bestand_montag`
  UNION ALL SELECT 'roh_lieferungen', lauf_id, geladen_um FROM `b4c-bestellcheck-hs26.b4c_bestellcheck.roh_lieferungen`
  UNION ALL SELECT 'roh_verderb', lauf_id, geladen_um FROM `b4c-bestellcheck-hs26.b4c_bestellcheck.roh_verderb`
  UNION ALL SELECT 'roh_vorwarnungen', lauf_id, geladen_um FROM `b4c-bestellcheck-hs26.b4c_bestellcheck.roh_vorwarnungen`
)
GROUP BY lauf_id, tabelle
ORDER BY MIN(geladen_um), tabelle;

-- 8 Wiederholbarkeit: Alle Läufe mit Stichtag 9.11. (SW10 mit Python, SW11 mit dbt) liefern denselben Entwurf.
--   Erwartung: pro Produkt «verschiedene_ergebnisse = 1».
SELECT produkt, COUNT(DISTINCT lauf_id) AS laeufe,
       COUNT(DISTINCT FORMAT('%d|%d|%s|%s', menge_vorschlag, menge_rueckfall, ampel, begruendung)) AS verschiedene_ergebnisse,
       ANY_VALUE(menge_vorschlag) AS menge, ANY_VALUE(ampel) AS ampel
FROM `b4c-bestellcheck-hs26.b4c_bestellcheck.bestellentwurf`
WHERE stichtag = DATE '2026-11-09'
GROUP BY produkt
ORDER BY produkt;

-- 9 Transformation: wie viele Zeilen jede Bereinigungsregel R1–R5 im letzten Lauf betroffen hat
SELECT SUBSTR(lauf_id, 1, 8) AS lauf, tabelle, regel, betroffene_zeilen
FROM `b4c-bestellcheck-hs26.b4c_bestellcheck.meta_bereinigung`
ORDER BY tabelle, regel;

-- ============================================================ ab Governance (Episode 22): Monitoring der Verantwortung
-- 10 Freigaben aus Gewohnheit (R10): pro Lauf und Rolle, wie viele Zeilen unverändert freigegeben wurden
--    und wie viele Minuten zwischen Anfrage und Antwort lagen. Hoher Anteil unverändert in kurzer Zeit → Stichprobe.
SELECT SUBSTR(p.lauf_id, 1, 8) AS lauf, IFNULL(p.rolle, '(niemand)') AS rolle, COUNT(*) AS zeilen,
       COUNTIF(p.status = 'freigegeben') AS unveraendert,
       COUNTIF(p.status = 'geändert freigegeben') AS geaendert,
       ROUND(100 * SAFE_DIVIDE(COUNTIF(p.status = 'freigegeben'),
             COUNTIF(p.status IN ('freigegeben', 'geändert freigegeben')))) AS anteil_unveraendert_prozent,
       ROUND(TIMESTAMP_DIFF(MIN(p.zeitpunkt), MIN(a.erstellt_um), SECOND) / 60, 1) AS minuten_bis_antwort
FROM `b4c-bestellcheck-hs26.b4c_bestellcheck.freigabe_protokoll` p
LEFT JOIN (SELECT lauf_id, MIN(erstellt_um) AS erstellt_um
           FROM `b4c-bestellcheck-hs26.b4c_bestellcheck.freigabe_anfrage` GROUP BY lauf_id) a USING (lauf_id)
GROUP BY lauf, rolle
ORDER BY MIN(p.zeitpunkt);

-- 11 Fehlalarme (R01): Kam die angekündigte Störung? Lieferungen, die im Störungszeitraum fällig waren.
--    Alle pünktlich und vollständig → «Fehlalarm?»: dann Ladder für S6 eine Stufe zurück (Inhaber entscheidet).
SELECT v.vorwarnung_id, v.angekuendigt_am, v.stoerung_von, v.stoerung_bis, v.vorlauf_tage,
       COUNT(l.lieferschein) AS lieferungen_im_zeitraum,
       COUNTIF(l.verspaetung_tage > 0 OR NOT l.vollstaendig) AS gestoert,
       CASE WHEN COUNT(l.lieferschein) = 0 THEN 'noch nicht beurteilbar'
            WHEN COUNTIF(l.verspaetung_tage > 0 OR NOT l.vollstaendig) = 0 THEN 'Fehlalarm?'
            ELSE 'Störung eingetreten' END AS urteil
FROM `b4c-bestellcheck-hs26.b4c_bestellcheck.fakt_vorwarnung` v
LEFT JOIN `b4c-bestellcheck-hs26.b4c_bestellcheck.fakt_lieferung` l
  ON l.zugesagt_am BETWEEN v.stoerung_von AND v.stoerung_bis
GROUP BY v.vorwarnung_id, v.angekuendigt_am, v.stoerung_von, v.stoerung_bis, v.vorlauf_tage
ORDER BY v.angekuendigt_am;

-- 12 Alarmmüdigkeit (R07): pro Stichtag (letzter Lauf), bei wie vielen Produkten S4 aktiv war.
--    4 Wochen hintereinander aktiv ohne Reaktion → S4 nur noch anzeigen (Ladder Stufe 1).
WITH letzte AS (
  SELECT stichtag, ARRAY_AGG(lauf_id ORDER BY erstellt_um DESC LIMIT 1)[OFFSET(0)] AS lauf_id
  FROM `b4c-bestellcheck-hs26.b4c_bestellcheck.bestellentwurf` GROUP BY stichtag)
SELECT b.stichtag, COUNTIF(b.s4) AS produkte_mit_s4, COUNT(*) AS produkte
FROM `b4c-bestellcheck-hs26.b4c_bestellcheck.bestellentwurf` b
JOIN letzte USING (stichtag, lauf_id)
GROUP BY b.stichtag
ORDER BY b.stichtag;
