import { writeFileSync, mkdirSync } from "node:fs";

mkdirSync("images", { recursive: true });

const ink = "#1c2b24";
const green = "#1f4d3a";
const leaf = "#6e8f72";
const clay = "#c46b4a";
const gold = "#d7a441";
const blue = "#3d6f8f";
const cream = "#f4efe6";

function frame(inner, label) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="${label}">
  <rect width="640" height="360" fill="${cream}"/>
  <g fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
    ${inner}
  </g>
</svg>
`;
}

const scenes = {
  "rust-posilovani": frame(`
    <circle cx="210" cy="118" r="28" fill="${cream}"/>
    <path d="M210 150 v70 M180 175 h60 M168 248 l42-28 42 28"/>
    <path d="M150 188 h-36 M300 188 h36" stroke="${green}" stroke-width="10"/>
    <path d="M400 250 V130" stroke="${leaf}"/>
    <path d="M372 158 l28-28 28 28" stroke="${leaf}"/>
  `, "Dítě s činkou a šipka růstu"),
  "chrupavka": frame(`
    <path d="M250 70 v220" stroke="${blue}"/>
    <path d="M210 150 h80" stroke="${gold}" stroke-width="14"/>
    <circle cx="430" cy="150" r="54" stroke="${green}"/>
    <path d="M430 122 v56 M402 150 h56" stroke="${green}"/>
  `, "Rostoucí kost a ochrana"),
  "sila-nad-vek": frame(`
    <circle cx="180" cy="200" r="36" fill="${cream}"/>
    <path d="M180 240 v40"/>
    <circle cx="320" cy="170" r="36" fill="${cream}"/>
    <path d="M320 210 v70 M290 240 h60"/>
    <path d="M430 250 c40-80 70-80 90-20" stroke="${green}"/>
  `, "Síla roste rychleji než věk"),
  "dohled": frame(`
    <circle cx="230" cy="150" r="26" fill="${cream}"/>
    <path d="M230 180 v60 M200 200 h60"/>
    <circle cx="400" cy="120" r="30" fill="${cream}"/>
    <path d="M400 154 v90 M455 130 l-30 20"/>
    <path d="M470 200 c20 30 10 50-20 60" stroke="${green}"/>
  `, "Dospělý dohlíží na cvičení"),
  "strecink": frame(`
    <circle cx="250" cy="110" r="26" fill="${cream}"/>
    <path d="M250 140 v80 M210 250 l40-40 70 10"/>
    <path d="M430 90 l70 70 M500 90 l-70 70" stroke="${clay}" stroke-width="8"/>
  `, "Protažení a přeškrtnuté zranění"),
  "sila-zraneni": frame(`
    <path d="M180 220 h80 l20-70 20 70 h80" stroke="${green}"/>
    <circle cx="430" cy="160" r="48" stroke="${green}"/>
    <path d="M430 136 v48 M406 160 h48" stroke="${green}"/>
  `, "Síla jako štít"),
  "rozcvicka": frame(`
    <circle cx="160" cy="200" r="22" fill="${cream}"/>
    <path d="M160 224 v50 M140 250 h40"/>
    <path d="M250 250 l30-40 30 20 30-50 30 30" stroke="${gold}"/>
    <circle cx="470" cy="150" r="18" stroke="${leaf}" fill="${leaf}" fill-opacity="0.35"/>
    <path d="M470 168 v40"/>
  `, "Rozcvička s rovnováhou a výskokem"),
  "kyselina": frame(`
    <path d="M200 90 c30 40 10 70-10 110" stroke="${blue}"/>
    <path d="M250 100 c20 50 0 80-16 120" stroke="${blue}"/>
    <path d="M360 110 l80 80 M440 110 l-80 80" stroke="${clay}"/>
    <path d="M300 250 h160" stroke="${ink}"/>
  `, "Kapky a přeškrtnutá bolest"),
  "brzdeni": frame(`
    <path d="M120 250 L300 140 L520 250" stroke="${leaf}"/>
    <circle cx="300" cy="150" r="22" fill="${cream}"/>
    <path d="M300 174 l-20 40 M300 190 l24 36"/>
    <path d="M430 200 l40 20" stroke="${clay}"/>
  `, "Běh z kopce"),
  "lokalni-tuk": frame(`
    <circle cx="230" cy="180" r="70" stroke="${gold}"/>
    <path d="M200 180 h60 M230 150 v60" stroke="${gold}"/>
    <path d="M380 120 h140 M380 170 h110 M380 220 h150" stroke="${green}"/>
  `, "Jedno místo versus celé tělo"),
  "pot": frame(`
    <path d="M250 80 c40 50 40 90 0 140 c-40-50-40-90 0-140z" stroke="${blue}" fill="${blue}" fill-opacity="0.2"/>
    <circle cx="430" cy="170" r="46" stroke="${gold}"/>
    <path d="M400 170 h60 M430 140 v60" stroke="${gold}"/>
  `, "Kapka potu a teplo"),
  "vnejsi-pozornost": frame(`
    <circle cx="180" cy="170" r="28" fill="${cream}"/>
    <path d="M180 202 v70"/>
    <path d="M210 190 L360 150" stroke="${green}"/>
    <circle cx="430" cy="140" r="34" stroke="${clay}" fill="${clay}" fill-opacity="0.25"/>
    <circle cx="430" cy="140" r="8" fill="${clay}" stroke="none"/>
  `, "Pohled na terč, ne na ruku"),
  "spanek-pamet": frame(`
    <path d="M160 200 a50 50 0 1 0 40-90 a40 40 0 1 1-40 90z" fill="${blue}" fill-opacity="0.25" stroke="${blue}"/>
    <circle cx="430" cy="190" r="36" stroke="${green}"/>
    <path d="M400 190 h60 M430 160 v60" stroke="${green}"/>
  `, "Měsíc a upevněný pohyb"),
  "michani": frame(`
    <rect x="120" y="90" width="90" height="120" rx="12" stroke="${green}"/>
    <rect x="250" y="130" width="90" height="120" rx="12" stroke="${gold}"/>
    <rect x="390" y="80" width="90" height="120" rx="12" stroke="${clay}"/>
    <path d="M210 150 H250 M340 190 H390" stroke="${ink}"/>
  `, "Tři různé karty cviků"),
  "predstava": frame(`
    <circle cx="230" cy="170" r="30" fill="${cream}"/>
    <path d="M230 204 v70"/>
    <path d="M300 120 h150 a40 40 0 0 1 0 80 H300z" stroke="${leaf}" fill="${leaf}" fill-opacity="0.2"/>
    <circle cx="390" cy="160" r="16" stroke="${green}"/>
  `, "Člověk a představa pohybu"),
  "zlate-okno": frame(`
    <rect x="150" y="80" width="150" height="180" rx="8" stroke="${gold}"/>
    <path d="M150 170 h150 M225 80 v180" stroke="${gold}"/>
    <path d="M360 240 C420 240 430 140 520 120" stroke="${green}"/>
    <path d="M490 110 l30 10 -20 24" stroke="${green}"/>
  `, "Okno a cesta, která pokračuje"),
  "skolka-mic": frame(`
    <circle cx="180" cy="190" r="24" fill="${cream}"/>
    <path d="M180 216 v60 M160 250 h40"/>
    <circle cx="320" cy="200" r="22" stroke="${clay}" fill="${clay}" fill-opacity="0.3"/>
    <circle cx="460" cy="170" r="24" fill="${cream}"/>
    <path d="M460 196 v70 M430 250 l30-30 40 10"/>
  `, "Dvě děti a míč"),
  "biologicky-vek": frame(`
    <circle cx="200" cy="200" r="26" fill="${cream}"/>
    <path d="M200 230 v40"/>
    <circle cx="420" cy="150" r="26" fill="${cream}"/>
    <path d="M420 180 v90"/>
    <path d="M300 80 v200" stroke="${gold}" stroke-dasharray="10 12"/>
  `, "Dvě děti stejného věku, různě vyspělé"),
  "kosti-deti": frame(`
    <circle cx="200" cy="160" r="26" fill="${cream}"/>
    <path d="M200 190 v40 M170 250 l30-30 30 40"/>
    <path d="M360 230 c20-80 80-80 100 0" stroke="${blue}" stroke-width="12"/>
    <path d="M390 120 l20-30 20 30" stroke="${leaf}"/>
  `, "Skákající dítě a kost"),
  "kosti-vrchol": frame(`
    <path d="M120 250 C220 250 240 80 320 80 C420 80 430 250 540 250" stroke="${green}"/>
    <circle cx="320" cy="80" r="10" fill="${gold}" stroke="${gold}"/>
  `, "Vrchol kostní hmoty"),
  "artritida": frame(`
    <circle cx="250" cy="180" r="40" stroke="${blue}"/>
    <circle cx="330" cy="180" r="40" stroke="${blue}"/>
    <path d="M430 240 c30-70 70-70 90-10" stroke="${green}"/>
  `, "Kloub a chůze"),
  "tehotenstvi-klid": frame(`
    <circle cx="250" cy="130" r="26" fill="${cream}"/>
    <path d="M250 160 v40 c40 10 70 30 80 60"/>
    <path d="M230 200 h50"/>
    <path d="M430 220 l50-70" stroke="${green}"/>
  `, "Chůze v těhotenství"),
  "tehotenstvi-davka": frame(`
    <circle cx="140" cy="200" r="16" fill="${green}" stroke="${green}"/>
    <circle cx="250" cy="200" r="16" fill="${green}" stroke="${green}"/>
    <circle cx="360" cy="200" r="16" fill="${green}" stroke="${green}"/>
    <circle cx="470" cy="200" r="16" fill="${green}" stroke="${green}"/>
    <circle cx="560" cy="200" r="16" stroke="${green}"/>
    <path d="M140 230 H560" stroke="${leaf}"/>
  `, "Pět kratších procházek"),
  "naznak": frame(`
    <circle cx="180" cy="200" r="24" fill="${cream}"/>
    <path d="M210 200 h160"/>
    <path d="M250 160 v80" stroke="${clay}"/>
    <path d="M430 120 l70 90 M500 120 l-70 90" stroke="${clay}"/>
  `, "Poloha na zádech přeškrtnutá"),
  "klouby-tehotenstvi": frame(`
    <circle cx="280" cy="140" r="26" fill="${cream}"/>
    <path d="M280 170 v50 c50 20 70 40 40 80"/>
    <circle cx="300" cy="230" r="14" stroke="${gold}"/>
    <path d="M430 250 l20-80 40 30" stroke="${leaf}"/>
  `, "Posunuté těžiště"),
  "panevni": frame(`
    <path d="M220 120 h200 v40 c0 90-40 140-100 140 s-100-50-100-140z" stroke="${green}"/>
    <path d="M280 200 v40 M360 200 v40" stroke="${leaf}"/>
  `, "Pánev a jemné cvičení"),
  "chuze-pady": frame(`
    <circle cx="180" cy="160" r="24" fill="${cream}"/>
    <path d="M180 188 v70 M150 250 l30-20 40 20"/>
    <path d="M360 110 l60 60 M420 110 l-60 60" stroke="${clay}"/>
    <circle cx="500" cy="200" r="36" stroke="${green}"/>
    <path d="M500 176 v48" stroke="${green}"/>
  `, "Samotná chůze a rovnováha"),
  "rovnovaha": frame(`
    <circle cx="320" cy="110" r="28" fill="${cream}"/>
    <path d="M320 142 v90 M320 180 l-50 20 M320 250 l10 40 M300 290 h70" stroke="${green}"/>
    <path d="M250 300 h140" stroke="${gold}"/>
  `, "Stoj na jedné noze"),
  "sezeni": frame(`
    <rect x="120" y="170" width="120" height="16" stroke="${ink}"/>
    <circle cx="170" cy="130" r="22" fill="${cream}"/>
    <path d="M170 154 v16"/>
    <path d="M300 200 H520" stroke="${green}"/>
    <path d="M480 180 l40 20 -40 20" stroke="${green}"/>
  `, "Ze židle do chůze"),
  "kratke-useky": frame(`
    <path d="M100 250 h60 M200 250 h40 M280 250 h90 M410 250 h30 M480 250 h70" stroke="${green}" stroke-width="10"/>
  `, "Krátké úseky pohybu"),
  "test-reci": frame(`
    <circle cx="220" cy="170" r="28" fill="${cream}"/>
    <path d="M250 180 h40"/>
    <path d="M300 140 h150 v80 H300z" stroke="${leaf}" fill="${leaf}" fill-opacity="0.15"/>
    <path d="M460 120 c30 20 30 70 0 90" stroke="${gold}"/>
  `, "Řeč při chůzi"),
  "jeste-dnes": frame(`
    <circle cx="200" cy="160" r="50" stroke="${gold}" fill="${gold}" fill-opacity="0.25"/>
    <circle cx="430" cy="190" r="28" fill="${cream}"/>
    <path d="M430 222 v50 M400 250 h60"/>
    <path d="M300 180 H380" stroke="${green}"/>
  `, "Slunce a pohyb v týž den"),
  "spanek-kvalita": frame(`
    <path d="M140 230 h200 v-40 h-40 v-30 h-120z" stroke="${blue}"/>
    <path d="M420 220 c40-70 90-70 110-10" stroke="${green}"/>
    <circle cx="500" cy="120" r="16" stroke="${gold}" fill="${gold}" fill-opacity="0.4"/>
  `, "Postel a lehčí ráno"),
  "nalada": frame(`
    <circle cx="240" cy="170" r="70" stroke="${leaf}"/>
    <path d="M210 160 h20 M270 160 h20" stroke="${ink}"/>
    <path d="M210 190 q30 30 60 0" stroke="${green}"/>
    <path d="M400 240 c20-60 50-60 70-10" stroke="${green}"/>
  `, "Klidnější výraz po procházce"),
  "deti-60": frame(`
    <circle cx="150" cy="190" r="20" fill="${cream}"/>
    <circle cx="270" cy="170" r="20" fill="${cream}"/>
    <circle cx="390" cy="190" r="20" fill="${cream}"/>
    <circle cx="510" cy="160" r="20" fill="${cream}"/>
    <path d="M150 214 v40 M270 194 v60 M390 214 v40 M510 184 v70"/>
  `, "Děti v pohybu"),
  "predskolaci": frame(`
    <circle cx="200" cy="200" r="22" fill="${cream}"/>
    <path d="M200 224 v40 M170 250 h60"/>
    <rect x="320" y="150" width="140" height="100" rx="16" stroke="${gold}"/>
    <path d="M340 200 h100 M340 220 h70" stroke="${leaf}"/>
  `, "Hra předškoláka"),
  "konkretni-sval": frame(`
    <circle cx="230" cy="120" r="26" fill="${cream}"/>
    <path d="M230 150 v100 M190 180 h80"/>
    <path d="M270 180 q50 10 40 50" stroke="${clay}" stroke-width="12"/>
    <path d="M190 230 q-20 40 20 60" stroke="${ink}"/>
  `, "Zvýrazněný pracující sval"),
  "zvolna": frame(`
    <circle cx="140" cy="240" r="14" fill="${green}" stroke="${green}"/>
    <circle cx="260" cy="200" r="20" fill="${green}" stroke="${green}"/>
    <circle cx="400" cy="150" r="28" fill="${green}" stroke="${green}"/>
    <circle cx="530" cy="100" r="34" stroke="${green}"/>
  `, "Postupné zvětšování zátěže"),
  "propriocepce": frame(`
    <path d="M160 260 h320" stroke="${gold}"/>
    <circle cx="320" cy="150" r="26" fill="${cream}"/>
    <path d="M320 180 v40 M290 210 h60 M320 220 l-30 40 M320 220 l30 40" stroke="${green}"/>
    <circle cx="470" cy="200" r="30" stroke="${leaf}" stroke-dasharray="8 10"/>
  `, "Rovnováha na úzké ploše"),
  "kosti-90": frame(`
    <path d="M160 250 h300" />
    <path d="M200 250 v-40 M280 250 v-80 M360 250 v-120 M440 250 v-70" stroke="${blue}" stroke-width="12"/>
    <path d="M360 110 l0-30" stroke="${leaf}"/>
  `, "Pravidelná zátěž pro kosti"),
  "obrazovka": frame(`
    <rect x="120" y="110" width="160" height="110" rx="8"/>
    <path d="M160 250 h80"/>
    <path d="M360 220 l40-70 40 40 40-60" stroke="${green}"/>
    <circle cx="520" cy="140" r="18" fill="${cream}"/>
  `, "Obrazovka a pohyb venku"),
};

for (const [id, svg] of Object.entries(scenes)) {
  writeFileSync(`images/${id}.svg`, svg);
}
console.log("wrote", Object.keys(scenes).length);
