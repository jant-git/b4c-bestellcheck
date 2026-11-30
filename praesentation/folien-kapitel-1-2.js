// Folien «B4C Kapitel 1+2» (v3: Projekt im Vordergrund), Stil wie «B4C Governance 2026-11-29.pptx». Daten synthetisch.
// Erzeugt «B4C Kapitel 1+2 2026-12-02.pptx». Folientext und Sprechtext (Notizen) stehen hier im Skript.
//
// Starten:
//   npm install pptxgenjs                      (einmal, in einem Ordner ausserhalb des Repos)
//   APPLY_THEME=<pfad>/apply_theme.js node folien-kapitel-1-2.js "B4C Kapitel 1+2 2026-12-02.pptx"
// APPLY_THEME zeigt auf scripts/apply_theme.js aus dem pptx-Skill von Claude. Es schreibt die
// Theme-Farben in die Datei. Ohne APPLY_THEME entsteht das Deck mit den Standardfarben von Office.
const pptxgen = require("pptxgenjs");
const applyTheme = process.env.APPLY_THEME
  ? require(process.env.APPLY_THEME).applyTheme
  : async () => console.warn("APPLY_THEME nicht gesetzt: Theme-Farben nicht angewendet.");

const OUT = process.argv[2] || "deck.pptx";
const THEME = {
  name: "B4C",
  headFontFace: "Calibri",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "1B2838", lt1: "FFFFFF", dk2: "525B66", lt2: "F6F3EE",
    accent1: "2F6DB5", accent2: "C2620F", accent3: "2E7D4F", accent4: "B42318",
    accent5: "F2A65A", accent6: "8A4508", hlink: "0563C1", folHlink: "954F72",
  },
};
const HEX = THEME.colors;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = "B4C Kapitel 1+2";
pres.author = "Kleinklasse B4C";
const C = pres.SchemeColor;

const DARK_CARD = "2A3B52";
const DARK_MUTED = "CBD3DD";
const TINT = { blue: "E3ECF7", green: "E6F0E9", orange: "FCEBDC", red: "F9E1DF", grey: "ECEAE6" };

// ---------- Layouts ----------
pres.defineSlideMaster({
  title: "TITEL_DUNKEL",
  background: { color: HEX.dk1 },
  objects: [
    { placeholder: { options: { name: "kicker", type: "body", x: 0.8, y: 1.05, w: 11.5, h: 0.4, fontSize: 14, bold: true, color: C.accent5, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 1.6, w: 11.5, h: 1.9, fontSize: 44, bold: true, color: C.background1, align: "left", valign: "top", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 3.65, w: 10.5, h: 1.0, fontSize: 20, color: DARK_MUTED, valign: "top", margin: 0 }, text: "" } },
  ],
});
const FOOT = "B4C · Kleinklasse · Kapitel 1 + 2 · alle Daten synthetisch";
pres.defineSlideMaster({
  title: "INHALT",
  background: { color: HEX.lt2 },
  margin: [0.5, 0.6, 0.6, 0.6],
  objects: [
    { placeholder: { options: { name: "kicker", type: "body", x: 0.6, y: 0.35, w: 12.1, h: 0.35, fontSize: 13, bold: true, color: C.accent2, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.8, w: 12.13, h: 0.8, fontSize: 32, bold: true, color: C.text1, align: "center", valign: "middle", margin: 0 }, text: "" } },
    { text: { text: FOOT, options: { x: 7.6, y: 7.05, w: 4.75, h: 0.3, fontSize: 10, color: C.text2, align: "right", margin: 0 } } },
  ],
  slideNumber: { x: 12.45, y: 7.05, w: 0.3, h: 0.3, fontSize: 10, color: C.text2, align: "right", margin: 0 },
});

// ---------- Helfer ----------
const shadow = () => ({ type: "outer", color: "000000", opacity: 0.12, blur: 6, offset: 2, angle: 90 });
function card(s, x, y, w, h, fill, name, withShadow = true) {
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: fill || C.background1 }, line: { color: fill || C.background1, width: 0 }, shadow: withShadow ? shadow() : undefined, objectName: name });
}
function txt(s, text, o) {
  s.addText(text, Object.assign({ isTextBox: true, margin: 0, fontSize: 14, color: C.text1, valign: "top" }, o));
}
function circle(s, x, y, d, fill, label, name) {
  s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { color: fill, width: 0 }, objectName: name });
  s.addText(label, { isTextBox: true, x, y, w: d, h: d, margin: 0, align: "center", valign: "middle", fontSize: d > 0.5 ? 18 : 14, bold: true, color: C.background1, objectName: name + " Text" });
}
function arrow(s, x, y, name, dir = "right") {
  const shp = { right: pres.shapes.RIGHT_ARROW, down: pres.shapes.DOWN_ARROW, up: pres.shapes.UP_ARROW }[dir];
  const [w, h] = dir === "right" ? [0.3, 0.32] : [0.32, 0.3];
  s.addShape(shp, { x, y, w, h, fill: { color: C.text2 }, line: { color: C.text2, width: 0 }, objectName: name });
}
function chip(s, x, y, label, fill, name) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 0.62, h: 0.3, rectRadius: 0.08, fill: { color: fill }, line: { color: fill, width: 0 }, objectName: name });
  s.addText(label, { isTextBox: true, x, y, w: 0.62, h: 0.3, margin: 0, align: "center", valign: "middle", fontSize: 11, bold: true, color: C.background1, objectName: name + " Text" });
}
function contentSlide(section, kicker, title) {
  const s = pres.addSlide({ masterName: "INHALT", sectionTitle: section });
  s.addText(kicker, { placeholder: "kicker" });
  s.addText(title, { placeholder: "title" });
  return s;
}
function table(s, header, rows, opt) {
  const hdr = header.map((h) => ({ text: h, options: { bold: true, color: C.background1, fill: { color: C.text1 }, fontSize: opt.fontSize || 13 } }));
  const body = rows.map((r) => r.map((c) => (typeof c === "string" ? { text: c, options: {} } : c)));
  s.addTable([hdr, ...body], Object.assign({
    x: 0.6, w: 12.13, fontSize: 13, color: C.text1, fill: { color: C.background1 },
    border: { type: "solid", pt: 0.75, color: "DDD8CF" }, valign: "middle", margin: [0.04, 0.1, 0.04, 0.1], autoPage: false,
  }, opt));
}
// Sprechtext mit Zeitangabe aus der Wortzahl (etwa 2.2 Wörter pro Sekunde)
let SEK_TOTAL = 0;
function sprechtext(s, text) {
  const sek = Math.max(15, Math.round(text.split(/\s+/).length / 2.2 / 5) * 5);
  SEK_TOTAL += sek;
  s.addNotes(`Sprechtext · ca. ${sek} Sekunden\n«${text}»`);
}
const OK = (t) => ({ text: t, options: { bold: true, color: C.accent3 } });
const DIFF = (t) => ({ text: t, options: { bold: true, color: C.accent2 } });

// ================= Folie 1 · Titel =================
pres.addSection({ title: "Einstieg" });
{
  const s = pres.addSlide({ masterName: "TITEL_DUNKEL", sectionTitle: "Einstieg" });
  s.addText("B4C BESTELL-CHECK · KAPITEL 1 + 2", { placeholder: "kicker" });
  s.addText("Jeden Montag ein Bestellvorschlag, ohne dass jemand etwas anstösst.", { placeholder: "title" });
  s.addText("Wie wir unseren Bestell-Check nach Kapitel 1 und 2 gebaut haben: Daten laden, mit dbt umformen, prüfen, jede Woche von selbst.", { placeholder: "body" });
  txt(s, "Präsentation 02.12.2026 · Projektleitung · Domänenexpertise · Data Engineering · Analyse/BI", { x: 0.8, y: 5.25, w: 11, h: 0.35, fontSize: 15, bold: true, color: C.background1 });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 5.95, w: 3.6, h: 0.5, fill: { color: C.accent2 }, line: { color: C.accent2, width: 0 }, objectName: "Hinweis synthetisch" });
  txt(s, "Alle Daten synthetisch", { x: 0.8, y: 5.95, w: 3.6, h: 0.5, align: "center", valign: "middle", fontSize: 15, bold: true, color: C.background1 });
  txt(s, "Unterlagen mit Hilfe von KI erstellt", { x: 4.75, y: 5.95, w: 5, h: 0.5, valign: "middle", fontSize: 12, color: DARK_MUTED });
  sprechtext(s, "Wir stellen euch heute die technische Seite unseres Bestell-Checks vor, kurz B4C. Die Aufgabe war, Kapitel 1 und 2 am eigenen Projekt umzusetzen. Darum zeigen wir euch, wie bei uns die Daten jede Woche ins System kommen, wie daraus mit dbt ein Bestellvorschlag wird und wie wir dafür sorgen, dass dabei nur geprüfte Daten weiterverwendet werden.");
}

// ================= Folie 2 · Unser Projekt =================
pres.addSection({ title: "Unser Projekt" });
{
  const s = contentSlide("Unser Projekt", "UNSER PROJEKT", "B4C beantwortet jeden Montag eine Frage");
  const y = 1.85, h = 4.5;
  // Frage
  card(s, 0.6, y, 3.6, h, null, "Karte Frage");
  circle(s, 0.85, y + 0.3, 0.55, C.accent2, "?", "Kreis Frage");
  txt(s, "DIE FRAGE DES INHABERS", { x: 0.85, y: y + 1.1, w: 3.1, h: 0.3, fontSize: 11, bold: true, color: C.text2 });
  txt(s, "«Wie viel soll ich pro Snack bestellen, und gibt es ein Warnsignal?»", { x: 0.85, y: y + 1.5, w: 3.15, h: 1.9, fontSize: 22, bold: true, italic: true });
  txt(s, "Warnsignal: Der Lieferant hat eine Störung angekündigt, die Ware reicht nicht bis danach.", { x: 0.85, y: y + 3.4, w: 3.15, h: 0.95, fontSize: 12, color: C.text2 });
  arrow(s, 4.27, y + h / 2 - 0.16, "Pfeil Frage");
  // Eingaben
  card(s, 4.65, y, 4.3, h, null, "Karte Eingaben");
  txt(s, "Was reinkommt: 5 Listen pro Woche", { x: 4.9, y: y + 0.25, w: 3.9, h: 0.4, fontSize: 16, bold: true });
  const lists = [
    ["Strichliste", "wann ein Snack leer war"],
    ["Bestand am Montag", "gezählt, pro Produkt"],
    ["Lieferungen", "bestellt und zugesagt"],
    ["Verderb", "was weggeworfen wurde"],
    ["Vorwarnungen", "angekündigte Lieferstörungen"],
  ];
  lists.forEach((l, i) => {
    const yy = y + 0.85 + i * 0.7;
    s.addShape(pres.shapes.RECTANGLE, { x: 4.9, y: yy, w: 0.08, h: 0.52, fill: { color: C.accent1 }, line: { color: C.accent1, width: 0 }, objectName: `Marke Liste ${i + 1}` });
    txt(s, [{ text: l[0], options: { bold: true, breakLine: true } }, { text: l[1], options: { fontSize: 12, color: C.text2 } }], { x: 5.1, y: yy, w: 3.7, h: 0.6, fontSize: 14 });
  });
  arrow(s, 9.02, y + h / 2 - 0.16, "Pfeil Ergebnis");
  // Ergebnis
  card(s, 9.4, y, 3.33, h, TINT.orange, "Karte Ergebnis", false);
  txt(s, "Was rauskommt", { x: 9.65, y: y + 0.25, w: 2.9, h: 0.4, fontSize: 16, bold: true });
  txt(s, "ein Bestellentwurf pro Produkt", { x: 9.65, y: y + 0.65, w: 2.9, h: 0.35, fontSize: 13, color: C.text2 });
  txt(s, [
    { text: "Menge", options: { bullet: true, breakLine: true } },
    { text: "Ampel", options: { bullet: true, breakLine: true } },
    { text: "Begründung", options: { bullet: true } },
  ], { x: 9.65, y: y + 1.15, w: 2.9, h: 1.3, fontSize: 16, bold: true, paraSpaceAfter: 6 });
  txt(s, "Bestellt wird erst, wenn der Inhaber freigibt. Das war unser Thema letzte Woche.", { x: 9.65, y: y + 2.9, w: 2.85, h: 1.3, fontSize: 13 });
  txt(s, "4 Produkte: Chips, Cookies, Muesliriegel, Nuesse  ·  rund 160 Zeilen pro Woche  ·  alle Daten synthetisch", { x: 0.6, y: 6.55, w: 12.13, h: 0.3, fontSize: 12, italic: true, color: C.text2 });
  sprechtext(s, "Kurz zum Projekt, für alle, die es nicht mehr im Kopf haben. Unser Inhaber stellt sich jeden Montag dieselbe Frage: Wie viel soll ich pro Snack bestellen, und gibt es ein Warnsignal, zum Beispiel weil der Lieferant eine Störung angekündigt hat? Die Grundlage sind fünf Listen, die während der Woche geführt werden: eine Strichliste, wann ein Snack leer war, der gezählte Bestand am Montag, die Lieferungen, was verdorben ist, und die Vorwarnungen des Lieferanten. Daraus rechnet B4C für jedes der vier Produkte eine Menge, eine Ampel und eine kurze Begründung. Bestellt wird aber erst, wenn der Inhaber freigibt. Heute geht es um den Weg von den Listen bis zu diesem Entwurf.");
}

// ================= Folie 3 · Ein Montag =================
{
  const s = contentSlide("Unser Projekt", "SO LÄUFT EIN MONTAG", "Fünf Schritte, alle in Google Cloud");
  const steps = [
    { k: "MO 07:30", t: "Zeitplan", d: "Cloud Scheduler startet jeden Montag den Workflow", chips: [["K1", C.accent1], ["K2", C.accent3]], tint: TINT.blue },
    { k: "LADEN", t: "Rohdaten", d: "Der Job holt die 5 Listen aus dem Bucket und legt sie unverändert in BigQuery ab", chips: [["K1", C.accent1]], tint: TINT.blue },
    { k: "UMFORMEN", t: "dbt", d: "räumt die Rohdaten auf und baut daraus ein Sternschema", chips: [["K2", C.accent3]], tint: TINT.green },
    { k: "PRÜFEN", t: "14 Prüfungen", d: "Nur ohne FEHLER geht es weiter, sonst Alarm-Mail", chips: [["K2", C.accent3]], tint: TINT.red },
    { k: "ERGEBNIS", t: "Entwurf", d: "Menge, Ampel, Begründung. Danach gibt der Inhaber frei", chips: [["K2", C.accent3], ["GOV", C.accent2]], tint: TINT.orange },
  ];
  const x0 = 0.6, w = 2.15, gap = 0.345, y = 1.95, h = 2.4;
  steps.forEach((st, i) => {
    const x = x0 + i * (w + gap);
    card(s, x, y, w, h, st.tint, `Schritt ${i + 1}`, false);
    txt(s, st.k, { x: x + 0.18, y: y + 0.18, w: w - 0.36, h: 0.3, fontSize: 11, bold: true, color: C.text2 });
    txt(s, st.t, { x: x + 0.18, y: y + 0.5, w: w - 0.36, h: 0.4, fontSize: 17, bold: true });
    txt(s, st.d, { x: x + 0.18, y: y + 0.98, w: w - 0.36, h: 0.9, fontSize: 13, color: C.text2 });
    st.chips.forEach((c, j) => chip(s, x + 0.18 + j * 0.72, y + h - 0.45, c[0], c[1], `Chip ${i + 1}.${j + 1}`));
    if (i < steps.length - 1) arrow(s, x + w + 0.02, y + h / 2 - 0.16, `Pfeil ${i + 1}`);
  });
  const yb = 4.75, hb = 1.65;
  card(s, 0.6, yb, 5.9, hb, null, "Karte Alarm");
  circle(s, 0.85, yb + 0.3, 0.5, C.accent4, "!", "Kreis Alarm");
  txt(s, "Wenn etwas schiefgeht", { x: 1.55, y: yb + 0.28, w: 4.8, h: 0.4, fontSize: 17, bold: true });
  txt(s, "Cloud Monitoring schickt eine E-Mail. Dann gilt der Rückfall: Bestellblatt von Hand.", { x: 1.55, y: yb + 0.75, w: 4.75, h: 0.8, fontSize: 13, color: C.text2 });
  card(s, 6.83, yb, 5.9, hb, null, "Karte Code");
  circle(s, 7.08, yb + 0.3, 0.5, C.text1, "{ }", "Kreis Code");
  txt(s, "Alles liegt als Code im Repo", { x: 7.78, y: yb + 0.28, w: 4.8, h: 0.4, fontSize: 17, bold: true });
  txt(s, "Job, dbt-Projekt, Workflow und Alarm sind Dateien. Wir können alles jederzeit neu aufbauen.", { x: 7.78, y: yb + 0.75, w: 4.75, h: 0.8, fontSize: 13, color: C.text2 });
  txt(s, [
    { text: "K1", options: { bold: true, color: C.accent1 } }, { text: " Kapitel 1   ·   " },
    { text: "K2", options: { bold: true, color: C.accent3 } }, { text: " Kapitel 2   ·   " },
    { text: "GOV", options: { bold: true, color: C.accent2 } }, { text: " Governance, letzte Woche" },
  ], { x: 0.6, y: 6.6, w: 8, h: 0.3, fontSize: 11, color: C.text2 });
  sprechtext(s, "So sieht ein Montag bei uns aus. Um halb acht startet der Cloud Scheduler unseren Workflow. Zuerst lädt der Cloud-Run-Job die fünf Listen aus dem Bucket und legt sie unverändert in BigQuery ab. Dann formt dbt die Rohdaten um, zuerst in eine aufgeräumte Stufe und danach in ein Sternschema. Anschliessend laufen vierzehn Prüfungen, und nur wenn keine davon einen Fehler meldet, rechnet der Job den Bestellentwurf. Die kleinen Markierungen zeigen, aus welchem Kapitel ein Schritt stammt. Auf den nächsten zwei Folien gehen wir die beiden Kapitel einzeln durch.");
}

// ================= Folie 4 · Kapitel 1 =================
pres.addSection({ title: "Kapitel 1 + 2" });
{
  const s = contentSlide("Kapitel 1 + 2", "KAPITEL 1 · DATEN REIN, WIEDERHOLBAR", "Die Listen kommen unverändert und nachvollziehbar ins Projekt");
  const flow = [
    ["CLOUD STORAGE", "Bucket", "5 CSV, so wie sie geliefert werden"],
    ["CLOUD RUN JOB", "b4c-wochenlauf · laden", "liest die CSV, rechnet nichts um"],
    ["BIGQUERY", "roh_* mit lauf_id", "eine Kopie pro Lauf, alles als Text"],
  ];
  const fw = 3.7, fgap = 0.515, fy = 1.85, fh = 1.35;
  flow.forEach((f, i) => {
    const x = 0.6 + i * (fw + fgap);
    card(s, x, fy, fw, fh, TINT.blue, `Fluss ${i + 1}`, false);
    txt(s, f[0], { x: x + 0.2, y: fy + 0.15, w: fw - 0.4, h: 0.28, fontSize: 11, bold: true, color: C.text2 });
    txt(s, f[1], { x: x + 0.2, y: fy + 0.45, w: fw - 0.4, h: 0.38, fontSize: 16, bold: true, fontFace: "Courier New" });
    txt(s, f[2], { x: x + 0.2, y: fy + 0.88, w: fw - 0.4, h: 0.35, fontSize: 13, color: C.text2 });
    if (i < flow.length - 1) arrow(s, x + fw + 0.1, fy + fh / 2 - 0.16, `Pfeil Fluss ${i + 1}`);
  });
  const cards = [
    ["Original bleibt unverändert", "Die CSV liegen im Bucket. In roh_* stehen sie Wort für Wort als Text. Umgerechnet wird erst in dbt."],
    ["Jeder Lauf ist nachvollziehbar", "Jeder Lauf schreibt seine eigene Kopie mit lauf_id. Wir bewahren sie 13 Monate auf."],
    ["Programme mit wenig Rechten", "Der Job läuft als b4c-job-sa: Bucket nur lesen, nur ins eigene Dataset schreiben."],
    ["Gebaut aus dem Repo", "Cloud Build baut den Container, Artifact Registry speichert ihn, Cloud Run startet ihn."],
  ];
  const cw = 2.86, cgap = 0.23, cy = 3.5, ch = 2.75;
  cards.forEach((c, i) => {
    const x = 0.6 + i * (cw + cgap);
    card(s, x, cy, cw, ch, null, `Karte K1 ${i + 1}`);
    circle(s, x + 0.22, cy + 0.25, 0.42, C.accent1, "✓", `Kreis K1 ${i + 1}`);
    txt(s, c[0], { x: x + 0.22, y: cy + 0.8, w: cw - 0.44, h: 0.7, fontSize: 16, bold: true });
    txt(s, c[1], { x: x + 0.22, y: cy + 1.5, w: cw - 0.44, h: 1.15, fontSize: 13, color: C.text2 });
  });
  txt(s, "Wiederholbar: Dieselben Daten viermal gerechnet ergaben viermal denselben Entwurf (Folie 7).", { x: 0.6, y: 6.5, w: 12.13, h: 0.3, fontSize: 12, italic: true, color: C.text2 });
  sprechtext(s, "Kapitel 1 verlangt, dass Rohdaten so geladen werden, dass man jeden Lauf später nachvollziehen und wiederholen kann. Bei uns sieht das so aus: Die fünf CSV-Dateien liegen im Bucket. Der Job liest sie und schreibt sie in BigQuery in die roh-Tabellen, und zwar unverändert, alles als Text. Umgerechnet wird erst später in dbt. Jeder Lauf bekommt dabei eine eigene Nummer, die lauf_id, und seine eigene Kopie der Daten. So können wir auch nach Wochen noch sagen, mit welchen Daten ein bestimmter Vorschlag berechnet wurde. Der Job läuft mit einem eigenen Service-Account, der nur darf, was er braucht. Und gebaut wird er wie im Kurs mit Cloud Build direkt aus unserem Repo.");
}

// ================= Folie 5 · Kapitel 2 =================
{
  const s = contentSlide("Kapitel 1 + 2", "KAPITEL 2 · VON DEN ROHDATEN ZUR ANTWORT", "Der Workflow rechnet nur mit geprüften Daten weiter");
  // linke Spalte: Ablauf im Workflow
  const lx = 0.6, lw = 6.3;
  const box = (y, h, tint, title, sub, name) => {
    card(s, lx, y, lw, h, tint, name, false);
    txt(s, [{ text: title, options: { bold: true, breakLine: true } }, { text: sub, options: { fontSize: 13, color: C.text2 } }], { x: lx + 0.25, y: y + 0.1, w: lw - 0.5, h: h - 0.2, fontSize: 16, valign: "middle" });
  };
  box(1.85, 0.8, TINT.blue, "1 · laden", "Job b4c-wochenlauf, Modus laden → roh_*", "Workflow laden");
  arrow(s, lx + lw / 2 - 0.16, 2.68, "Pfeil W1", "down");
  box(3.0, 0.8, TINT.green, "2 · umformen", "derselbe Job, Modus transformieren: dbt build mit 14 Prüfungen", "Workflow umformen");
  arrow(s, lx + lw / 2 - 0.16, 3.83, "Pfeil W2", "down");
  box(4.15, 0.8, TINT.red, "3 · Qualitätsschranke", "Workflow liest qualitaet_lauf: FEHLER = 0?", "Workflow Schranke");
  arrow(s, lx + 1.4, 4.98, "Pfeil ja", "down");
  arrow(s, lx + lw - 1.72, 4.98, "Pfeil nein", "down");
  card(s, lx, 5.3, 3.0, 1.1, null, "Ergebnis ja");
  txt(s, [{ text: "ja → Bestellentwurf", options: { bold: true, color: C.accent3, breakLine: true } }, { text: "Menge, Ampel, Begründung", options: { fontSize: 13, color: C.text2 } }], { x: lx + 0.2, y: 5.4, w: 2.7, h: 0.9, fontSize: 15, valign: "middle" });
  card(s, lx + 3.3, 5.3, 3.0, 1.1, null, "Ergebnis nein");
  txt(s, [{ text: "nein → Stopp", options: { bold: true, color: C.accent4, breakLine: true } }, { text: "kein Entwurf, Alarm-Mail", options: { fontSize: 13, color: C.text2 } }], { x: lx + 3.5, y: 5.4, w: 2.7, h: 0.9, fontSize: 15, valign: "middle" });
  // rechte Spalte
  const rx = 7.3, rw = 5.43;
  const right = [
    [C.accent1, "Mo", "Zeitplan", "Cloud Scheduler b4c-montag startet den Workflow jeden Montag um 07:30."],
    [C.accent4, "!", "Alarm", "Scheitert der Job oder der Workflow, schickt Cloud Monitoring eine E-Mail."],
    [C.accent3, "=", "Gleiches Ergebnis wie vorher", "Unsere Bereinigung aus dem Python-MVP ist jetzt SQL in dbt. Es kommen dieselben 186 Zeilen heraus."],
  ];
  right.forEach((r, i) => {
    const y = 1.85 + i * 1.55;
    card(s, rx, y, rw, 1.4, null, `Karte rechts ${i + 1}`);
    circle(s, rx + 0.22, y + 0.25, 0.5, r[0], r[1], `Kreis rechts ${i + 1}`);
    txt(s, r[2], { x: rx + 0.95, y: y + 0.2, w: rw - 1.15, h: 0.38, fontSize: 16, bold: true });
    txt(s, r[3], { x: rx + 0.95, y: y + 0.6, w: rw - 1.15, h: 0.7, fontSize: 13, color: C.text2 });
  });
  txt(s, "Dateien: prototyp/workflow.yaml, prototyp/alarm-*.yaml, prototyp/job/transform/", { x: 0.6, y: 6.55, w: 12.13, h: 0.3, fontSize: 12, italic: true, color: C.text2 });
  sprechtext(s, "In Kapitel 2 geht es darum, aus den Rohdaten jede Woche eine Antwort zu machen. Das übernimmt bei uns der Workflow b4c-bestellcheck. Er ruft zuerst das Laden auf und dann das Umformen mit dbt. Danach kommt die Qualitätsschranke: Der Workflow schaut in die Tabelle mit den Prüfergebnissen. Steht dort ein Fehler, hört er auf, es gibt keinen Entwurf, und wir bekommen eine Alarm-Mail. Lieber kein Vorschlag als ein falscher. Rechts seht ihr, was das Ganze selbständig macht: den Zeitplan am Montag und den Alarm über Cloud Monitoring. Unsere Bereinigungsregeln gab es schon vorher als Python-Skript. Für dbt haben wir sie in SQL übersetzt und geprüft, dass genau dieselben 186 Zeilen herauskommen.");
}

// ================= Folie 6 · dbt =================
{
  const s = contentSlide("Kapitel 1 + 2", "EXKURS DBT · IN UNSEREM PROJEKT", "Unser dbt-Projekt: 12 Modelle, 1 Seed, 14 Tests");
  const cols = [
    { t: "Sources", sub: "schreibt der Job", items: ["roh_strichliste", "roh_bestand_montag", "roh_lieferungen", "roh_verderb", "roh_vorwarnungen"], x: 0.6, w: 2.15, tint: TINT.grey },
    { t: "Staging · stg_*", sub: "Typen, Namen, Doppelte", items: ["stg_strichliste", "stg_bestand", "stg_lieferungen", "stg_verderb", "stg_vorwarnungen"], x: 3.1, w: 2.05, tint: TINT.blue },
    { t: "Sternschema", sub: "Dimensionen und Fakten", items: ["dim_datum", "fakt_strichliste", "fakt_bestand", "fakt_lieferung", "fakt_verderb", "fakt_vorwarnung"], x: 5.5, w: 2.05, tint: TINT.green },
  ];
  const yg = 1.85, hg = 3.0;
  cols.forEach((c, i) => {
    card(s, c.x, yg, c.w, hg, c.tint, `Stufe ${c.t}`, false);
    txt(s, c.t, { x: c.x + 0.15, y: yg + 0.12, w: c.w - 0.3, h: 0.32, fontSize: 15, bold: true });
    txt(s, c.sub, { x: c.x + 0.15, y: yg + 0.44, w: c.w - 0.3, h: 0.28, fontSize: 11, italic: true, color: C.text2 });
    txt(s, c.items.map((n, j) => ({ text: n, options: { breakLine: j < c.items.length - 1 } })), { x: c.x + 0.15, y: yg + 0.85, w: c.w - 0.3, h: hg - 1.0, fontSize: 12, fontFace: "Courier New", paraSpaceAfter: 4 });
    if (i < cols.length - 1) arrow(s, c.x + c.w + 0.03, yg + hg / 2 - 0.16, `Pfeil Graph ${i + 1}`);
  });
  card(s, 3.1, 5.35, 2.05, 1.05, TINT.orange, "Seed", false);
  txt(s, [{ text: "Seed", options: { bold: true, breakLine: true } }, { text: "dim_produkt.csv: unsere Produktliste", options: { fontSize: 12, color: C.text2 } }], { x: 3.25, y: 5.45, w: 1.8, h: 0.9, fontSize: 14 });
  arrow(s, 3.97, 4.95, "Pfeil Seed", "up");
  card(s, 5.5, 5.35, 2.05, 1.05, TINT.red, "Tests", false);
  txt(s, [{ text: "14 Tests", options: { bold: true, breakLine: true } }, { text: "7 stoppen (error), 7 melden (warn)", options: { fontSize: 12, color: C.text2 } }], { x: 5.65, y: 5.45, w: 1.8, h: 0.9, fontSize: 14 });
  arrow(s, 6.37, 4.95, "Pfeil Tests", "down");
  txt(s, "Scheitert ein Schritt, baut dbt nichts, was darauf aufbaut.", { x: 0.6, y: 6.55, w: 7.0, h: 0.3, fontSize: 12, italic: true, color: C.text2 });
  const xr = 8.0, wr = 4.73;
  card(s, xr, 1.85, wr, 5.0, null, "Karte Begriffe");
  txt(s, "Die Begriffe aus dem Exkurs, bei uns", { x: xr + 0.25, y: 2.0, w: wr - 0.5, h: 0.4, fontSize: 16, bold: true });
  const terms = [
    ["dbt-Modell", "12 SQL-Dateien, jede baut eine Tabelle"],
    ["source()", "stg_bestand liest roh_bestand_montag"],
    ["ref()", "fakt_bestand liest stg_bestand, darum kommt es danach"],
    ["Materialisierung", "table: jeder Lauf baut neu, die Geschichte liegt in roh_*"],
    ["Variable", "lauf_id und stichtag, vom Workflow übergeben"],
    ["Test", "SQL sucht falsche Zeilen. Keine gefunden = bestanden"],
  ];
  terms.forEach((t, i) => {
    const y = 2.5 + i * 0.7;
    txt(s, t[0], { x: xr + 0.25, y, w: 1.7, h: 0.6, fontSize: 13, bold: true, color: C.accent2 });
    txt(s, t[1], { x: xr + 1.95, y, w: wr - 2.2, h: 0.6, fontSize: 13 });
  });
  sprechtext(s, "Das Umformen schauen wir noch etwas genauer an, weil der Exkurs zu dbt dazugehört. Links seht ihr, wie die Daten in unserem dbt-Projekt fliessen. Ganz links stehen die Sources, also die Rohtabellen, die unser Job geschrieben hat. Jedes Staging-Modell nimmt sich genau eine davon vor und räumt auf: Aus Text werden Zahlen und Daten, verschiedene Schreibweisen eines Produkts werden vereinheitlicht, Doppelte zusammengeführt. Darauf baut das Sternschema auf, mit einer Datums-Dimension und fünf Faktentabellen. Die Modelle verweisen mit ref() aufeinander, und daraus leitet dbt selbst ab, in welcher Reihenfolge es bauen muss. Die Produktliste liegt als Seed direkt im Projekt. Alle Modelle werden bei jedem Lauf als Tabelle neu gebaut, die Geschichte bleibt ja in den Rohdaten-Kopien. Am Schluss laufen unsere vierzehn Tests: Sieben stoppen den Lauf, sieben melden nur.");
}

// ================= Folie 7 · Nachweis =================
pres.addSection({ title: "Nachweis" });
{
  const s = contentSlide("Nachweis", "NACHWEIS · MONTAG, 30.11.2026", "Der erste Montag ganz ohne uns");
  const stats = [
    ["07:30", "vom Zeitplan gestartet, niemand von uns hat etwas angestossen", C.accent1],
    ["0", "FEHLER in 14 Prüfungen\n11 OK · 3 Warnungen (Q08, Q10, Q11)", C.accent3],
    ["4×", "dasselbe Ergebnis: 4 Läufe mit Stichtag 16.11., gleiche Menge, Ampel, Begründung", C.accent2],
    ["159", "Zeilen Rohdaten in der eigenen Kopie dieses Laufs", C.text1],
  ];
  const w = 2.85, gap = 0.243, y = 1.85, h = 2.35;
  stats.forEach((st, i) => {
    const x = 0.6 + i * (w + gap);
    card(s, x, y, w, h, null, `Zahl ${i + 1}`);
    txt(s, st[0], { x: x + 0.25, y: y + 0.2, w: w - 0.5, h: 0.95, fontSize: 54, bold: true, color: st[2], valign: "middle" });
    txt(s, st[1], { x: x + 0.25, y: y + 1.25, w: w - 0.5, h: 0.95, fontSize: 13, color: C.text2 });
  });
  const yb = 4.55, hb = 1.65;
  card(s, 0.6, yb, 5.9, hb, null, "Karte Entwurf");
  txt(s, "Entwurf für den Stichtag 16.11.", { x: 0.85, y: yb + 0.2, w: 5.4, h: 0.4, fontSize: 16, bold: true });
  txt(s, "Chips 38 · Cookies 23 · Muesliriegel 50 · Nuesse 26\nalle vier «Freigabe nötig» (zu wenig Fälle für die Entscheidregel)", { x: 0.85, y: yb + 0.65, w: 5.45, h: 0.9, fontSize: 14, color: C.text2 });
  card(s, 6.83, yb, 5.9, hb, TINT.orange, "Karte Freigabe", false);
  txt(s, "Niemand hat freigegeben, also nichts bestellt", { x: 7.08, y: yb + 0.2, w: 5.4, h: 0.4, fontSize: 16, bold: true });
  txt(s, "Um 11:01 lief die Frist ab: «nichts bestellt, Inhaber anrufen». So ist es gedacht.", { x: 7.08, y: yb + 0.65, w: 5.45, h: 0.9, fontSize: 14 });
  txt(s, [{ text: "Selbst nachsehen: ", options: { bold: true } }, { text: "Console → Workflows → b4c-bestellcheck → Ausführungen, Lauf 3f7f55d7. BigQuery: Abfragen 6, 7 und 8 in prototyp/abfragen.sql." }], { x: 0.6, y: 6.45, w: 12.13, h: 0.4, fontSize: 12, color: C.text2 });
  sprechtext(s, "Ob das alles wirklich ohne uns funktioniert, sieht man erst, wenn man nicht eingreift. Das war am Montag, 30. November, der Fall: Um halb acht hat der Zeitplan den Lauf gestartet, ohne dass jemand von uns etwas gemacht hat. Keine der vierzehn Prüfungen meldete einen Fehler, drei gaben eine Warnung, zum Beispiel wegen einer Lücke in einer Strichliste. Solche Mängel fangen unsere Regeln ab, darum brechen sie den Lauf nicht ab. Ausserdem haben wir dieselben Daten viermal gerechnet und jedes Mal genau denselben Entwurf bekommen. Das ist für uns der Beleg, dass der Lauf wiederholbar ist. Bestellt wurde nichts, weil niemand freigegeben hat, und genau so soll es sein.");
}

// ================= Folie 8 · Anpassungen =================
{
  const s = contentSlide("Nachweis", "WO WIR VOM KURS ABWEICHEN", "Drei kleine Anpassungen, die Absicht bleibt gleich");
  const B = (t) => ({ text: t, options: { bold: true } });
  table(s, ["Vorgabe im Kurs", "bei B4C", "warum"], [
    ["eine Partition pro Fahrplan-Version", B("eine Kopie pro Lauf (lauf_id)"), "Unsere Listen haben keine Versionsnummer, jeder Lauf aber eine Nummer."],
    ["zwei Jobs: laden und transformieren", B("ein Job mit zwei Modi"), "Ein Container weniger zu bauen und zu pflegen."],
    ["Dataplex-Scan prüft die Rohdaten", B("14 dbt-Tests im selben Lauf"), "Regeln an einem Ort neben dem SQL, auch über mehrere Tabellen, kein zusätzlicher Dienst."],
  ], { y: 1.9, colW: [3.6, 3.6, 4.93], rowH: [0.6, 0.85, 0.85, 0.85], fontSize: 15 });
  card(s, 0.6, 5.5, 12.13, 1.0, null, "Karte Beleg");
  circle(s, 0.85, 5.75, 0.5, C.accent3, "✓", "Kreis Beleg");
  txt(s, [{ text: "Die Schranke greift auch ohne Dataplex. ", options: { bold: true } }, { text: "Testlauf 27260af6 vom 23.11.: Q06 meldete FEHLER, es entstand kein Entwurf, die Alarm-Mail kam." }], { x: 1.55, y: 5.5, w: 11.0, h: 1.0, fontSize: 15, valign: "middle" });
  sprechtext(s, "An drei Stellen haben wir die Vorgaben an unser Projekt angepasst, die Absicht dahinter bleibt aber gleich. Erstens legen wir die Rohdaten pro Lauf ab und nicht pro Version, weil unsere Listen keine Versionsnummer haben. Zweitens haben wir einen Job mit zwei Modi statt zwei Jobs, das ist ein Container weniger. Und drittens prüfen wir die Daten mit dbt-Tests statt mit einem Dataplex-Scan. Die Tests laufen im selben Schritt wie die Umformung und können auch Regeln über mehrere Tabellen prüfen. Dass die Schranke damit wirklich greift, hat ein Testlauf am 23. November gezeigt.");
}

// ================= Folie 9 · Fazit =================
pres.addSection({ title: "Fazit" });
{
  const s = pres.addSlide({ masterName: "TITEL_DUNKEL", sectionTitle: "Fazit" });
  s.addText("FAZIT", { placeholder: "kicker" });
  s.addText("B4C ist nach Kapitel 1 und 2 gebaut und läuft seit dem 30.11. jeden Montag von selbst.", { placeholder: "title" });
  const items = [
    ["Kapitel 1", "Listen unverändert und pro Lauf abgelegt, Job mit wenig Rechten"],
    ["Kapitel 2", "dbt formt um, der Workflow rechnet nur mit geprüften Daten weiter"],
    ["Belegt", "Lauf 3f7f55d7: 0 FEHLER, 4× dasselbe Ergebnis"],
  ];
  items.forEach((it, i) => {
    const x = 0.8 + i * 3.95;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 3.85, w: 3.7, h: 1.45, fill: { color: DARK_CARD }, line: { color: DARK_CARD, width: 0 }, objectName: `Fazit ${i + 1}` });
    txt(s, it[0], { x: x + 0.22, y: 4.0, w: 3.3, h: 0.4, fontSize: 17, bold: true, color: C.accent5 });
    txt(s, it[1], { x: x + 0.22, y: 4.42, w: 3.3, h: 0.8, fontSize: 14, color: DARK_MUTED });
  });
  txt(s, "Fragen?", { x: 0.8, y: 5.85, w: 6, h: 0.8, fontSize: 40, bold: true, color: C.background1 });
  sprechtext(s, "Zusammengefasst: Unser Bestell-Check ist so aufgebaut, wie es Kapitel 1 und 2 vorsehen. Die Listen kommen unverändert und pro Lauf ins Projekt, dbt formt sie um, und der Workflow rechnet nur mit geprüften Daten weiter. Seit dem 30. November läuft das jeden Montag von selbst. Danke fürs Zuhören. Habt ihr Fragen?");
}

// ================= Anhang =================
pres.addSection({ title: "Anhang" });
{
  const s = contentSlide("Anhang", "ANHANG A1", "Die 14 Prüfungen im Lauf vom 30.11.2026");
  const rows = [
    ["Q01", "Strichliste: pro Tag und Produkt genau 1 Zeile", "FEHLER", "OK"],
    ["Q02", "Bestand: pro Montag und Produkt genau 1 Zeile", "FEHLER", "OK"],
    ["Q03", "jedes Produkt steht in der Produktliste", "FEHLER", "OK"],
    ["Q04", "keine Menge negativ", "FEHLER", "OK"],
    ["Q05", "Lieferung: bestellt ≤ zugesagt", "FEHLER", "OK"],
    ["Q06", "Bestand am Stichtag für jedes Produkt da", "FEHLER", "OK"],
    ["Q07", "jede Zeile als synthetisch gekennzeichnet", "FEHLER", "OK"],
    ["Q08", "Strichliste an jedem Öffnungstag geführt", "WARNUNG", "WARNUNG"],
    ["Q09", "Bestand am Stichtag gezählt, nicht geschätzt", "WARNUNG", "OK"],
    ["Q10", "Vorwarnung ≥ 7 Tage vor Störung", "WARNUNG", "WARNUNG"],
    ["Q11", "Produktnamen in den Rohdaten exakt", "WARNUNG", "WARNUNG"],
    ["Q12", "Strichliste an ≥ 90 % der Öffnungstage (IR-05)", "WARNUNG", "OK"],
    ["Q13", "Vorwarnung innert 1 Tag notiert (IR-01)", "WARNUNG", "OK"],
    ["Q14", "Bestand ≤ Vorwoche + seither geliefert", "WARNUNG", "OK"],
  ].map((r) => [{ text: r[0], options: { bold: true } }, r[1], r[2] === "FEHLER" ? { text: "stoppt", options: {} } : { text: "meldet", options: {} },
    r[3] === "OK" ? OK("✓ OK") : DIFF("WARNUNG")]);
  table(s, ["ID", "prüft", "bei Verstoss", "30.11."], rows, { y: 1.8, colW: [0.9, 7.6, 1.9, 1.73], rowH: 0.31, fontSize: 12 });
  txt(s, "Quelle: Tabelle qualitaet_lauf, Abfrage 6 in prototyp/abfragen.sql. Jede Prüfung ist eine SQL-Datei in prototyp/job/transform/tests/.", { x: 0.6, y: 6.65, w: 12.13, h: 0.3, fontSize: 11, italic: true, color: C.text2 });
  s.addNotes("Nur bei Fragen zeigen. Q01–Q07 stoppen den Lauf (dbt severity error), Q08–Q14 melden nur (severity warn). Q12 und Q13 prüfen Akzeptanzkriterien aus dem Anforderungskatalog (IR-05, IR-01).");
}
{
  const s = contentSlide("Anhang", "ANHANG A2", "Begriffe in Alltagssprache");
  table(s, ["Begriff", "Bedeutung", "bei uns"], [
    [{ text: "Pipeline", options: { bold: true } }, "Kette von Schritten, die aus Rohdaten eine Antwort macht", "laden → dbt → Prüfungen → Entwurf"],
    [{ text: "Cloud-Run-Job", options: { bold: true } }, "Programm als Container, das auf Abruf läuft und dann endet", "b4c-wochenlauf"],
    [{ text: "Workflow", options: { bold: true } }, "führt die Schritte in fester Reihenfolge aus", "b4c-bestellcheck"],
    [{ text: "Cloud Scheduler", options: { bold: true } }, "startet etwas zu einer festen Zeit, wie ein Wecker", "b4c-montag, Mo 07:30"],
    [{ text: "dbt", options: { bold: true } }, "führt SQL-Dateien in der richtigen Reihenfolge aus und prüft danach", "prototyp/job/transform/"],
    [{ text: "Staging", options: { bold: true } }, "Rohdaten aufgeräumt: Typen, Namen, keine Doppelten", "stg_*"],
    [{ text: "Sternschema", options: { bold: true } }, "Fakten (was gemessen wird) rund um Dimensionen (Produkt, Datum)", "dim_*, fakt_*"],
    [{ text: "Qualitätsschranke", options: { bold: true } }, "Schritt, der nur weitergeht, wenn keine Prüfung FEHLER meldet", "0 FEHLER → Entwurf"],
    [{ text: "Wiederholbar", options: { bold: true } }, "gleiche Daten ergeben immer dasselbe Ergebnis", "4 Läufe, 1 Ergebnis"],
    [{ text: "Service-Account", options: { bold: true } }, "Konto für ein Programm statt für eine Person", "b4c-job-sa, b4c-workflow-sa"],
  ], { y: 1.8, colW: [2.4, 6.2, 3.53], rowH: 0.45, fontSize: 13 });
  s.addNotes("Nur bei Fragen zeigen. Ausführlicher in 04-data-engineering.md Abschnitt 10 und 06-kapitel-1-2.md Abschnitt 5.");
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("geschrieben:", OUT, "· Sprechzeit gesamt ca.", SEK_TOTAL, "s");
})();
