export function escapeXml(text) {
  return text.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;',
  })[character]);
}

const ink = '#233631';
const green = '#71953b';
const blue = '#357b99';
const red = '#bd5743';
const path = (d, color = ink, width = 3) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const text = (x, y, value, size = 20, color = ink) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${color}">${escapeXml(value)}</text>`;
const circle = (x, y, radius, fill = 'white', color = ink) => `<circle cx="${x}" cy="${y}" r="${radius}" fill="${fill}" stroke="${color}" stroke-width="3"/>`;
const rect = (x, y, width, height, fill = 'white', color = ink) => `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="4" fill="${fill}" stroke="${color}" stroke-width="3"/>`;
const arrow = (x1, y1, x2, y2, color = green) => path(`M${x1} ${y1}L${x2} ${y2}`, color) +
  (y1 === y2 ? path(`M${x2 - 9} ${y2 - 7}l9 7-9 7`, color) : path(`M${x2 - 7} ${y2 - 9}l7 9 7-9`, color));
const ground = (x, y) => path(`M${x} ${y}v25M${x - 25} ${y + 25}h50M${x - 16} ${y + 35}h32M${x - 7} ${y + 45}h14`);
const resistor = (x, y, label = 'R') => path(`M${x - 50} ${y}h25m50 0h25`) +
  rect(x - 25, y - 12, 50, 24) + text(x, y - 25, label);
const source = (x, y, ac = false) => circle(x, y, 30) + (ac ?
  path(`M${x - 18} ${y}q9-20 18 0t18 0`, blue) :
  text(x, y - 5, '+', 23) + text(x, y + 18, '−', 23));
const switchSymbol = (x, y, closed = false) => path(`M${x - 45} ${y}h22m46 0h22`) +
  circle(x - 23, y, 3) + circle(x + 23, y, 3) + path(`M${x - 20} ${y}l40 ${closed ? 0 : -25}`);
const lamp = (x, y) => circle(x, y, 25) + path(`M${x - 17} ${y - 17}l34 34m-34 0 34-34`);
const capacitor = (x, y) => rect(x - 12, y - 24, 24, 48, 'white', 'white') +
  path(`M${x - 40} ${y}h30m0-22v44m20-44v44m0-22h30`);
const diode = (x, y) => path(`M${x - 35} ${y}h70m-22-20v40`) +
  `<path d="M${x - 14} ${y - 20}l27 20-27 20z" fill="white" stroke="${ink}" stroke-width="3"/>`;
const bars = (labels, values, color = green, displayValues = values) => labels.map((label, i) =>
  rect(90, 125 + i * 70, values[i], 34, color, color) +
  text(70, 148 + i * 70, label, 17) + text(110 + values[i], 148 + i * 70, String(displayValues[i]), 17)
).join('');
const documentIcon = (x, y, label) => path(`M${x} ${y}h75l25 25v100h-100zM${x + 75} ${y}v25h25M${x + 18} ${y + 50}h64m-64 20h64m-64 20h42`) + text(x + 50, y + 154, label, 19);
const battery = (x, y) => rect(x, y, 100, 150, '#e9eedf') + rect(x + 30, y - 10, 40, 10, ink) +
  text(x + 50, y + 40, '+', 28) + text(x + 50, y + 120, '−', 28);

const drawings = {
  documents: () => documentIcon(130, 115, 'PROPIS') + documentIcon(410, 115, 'NORMA') +
    text(180, 312, 'Obvezno', 20, red) + text(460, 312, 'Tehnička pravila', 20, blue) +
    path('M320 110v205', green, 2),
  standards: () => circle(100, 200, 45, '#e9eedf') + path('M55 200h90M100 155q-30 45 0 90q30-45 0-90M65 177h70M65 223h70') +
    documentIcon(270, 135, 'CENELEC') + documentIcon(470, 135, 'HZN') + text(100, 285, 'IEC'),
  documentCheck: () => documentIcon(250, 115, 'HRN HD 60364') + path('M390 180l25 25 50-65', green, 7) +
    text(320, 325, 'Izdanje + važeći zahtjevi'),
  symbols: () => {
    const glyphs = [
      source(95, 150, true) + text(95, 215, 'AC izvor', 17),
      resistor(245, 150, '') + text(245, 215, 'Otpornik', 17),
      path('M350 150h25m50 0h25') + rect(375, 136, 50, 28) + path('M375 150h50') + text(400, 215, 'Osigurač', 17),
      switchSymbol(550, 150) + text(550, 215, 'Sklopka', 17),
      source(95, 290) + text(95, 355, 'DC izvor', 17),
      lamp(245, 290) + text(245, 355, 'Svjetiljka', 17),
      ground(400, 265) + text(400, 355, 'Uzemljenje', 17),
      capacitor(550, 290) + text(550, 355, 'Kondenzator', 17),
    ];
    return glyphs.join('');
  },
  schemes: () => path('M90 150h180m-100 0v50m-80 50h180', blue) + rect(160, 200, 20, 40) +
    text(175, 300, 'Jednopolni prikaz', 18) + path('M360 140h200M360 180h200M360 220h200', blue) +
    text(460, 300, 'Pojedini vodiči', 18),
  meter: () => path('M140 215V180H225M275 180H370M470 180H500V310H140V275') + source(140, 245) +
    resistor(420, 180, 'R') + circle(250, 180, 25) + text(250, 188, 'A', 24) +
    path('M370 180v70h25M445 250h25v-70') + circle(420, 250, 25) + text(420, 258, 'V', 24) +
    text(250, 140, 'Serijski', 18) + text(500, 263, 'Paralelno', 18),
  ohm: () => path('M150 200V160H280M380 160H490V300H150V260') + source(150, 230) + resistor(330, 160, '12 Ω') +
    text(110, 230, '24 V', 19) + arrow(220, 300, 320, 300, blue) + text(270, 340, 'I = 2 A', 21),
  powerTriangle: () => path('M150 315H490V115z', blue, 5) +
    text(320, 350, 'P · W') + text(540, 225, 'Q · var') + text(300, 185, 'S · VA') +
    path('M190 315q0-22 22-34', green) + text(210, 300, 'φ', 18),
  phases: () => {
    const waves = [red, blue, green].map((color, phase) => {
      const points = Array.from({ length: 121 }, (_, i) => `${60 + i * 4.3},${215 - 70 * Math.sin(i * Math.PI / 30 - phase * 2 * Math.PI / 3)}`);
      return `<polyline points="${points.join(' ')}" fill="none" stroke="${color}" stroke-width="3"/>`;
    }).join('');
    return path('M60 115v200m0-100h520', ink, 2) + waves + text(320, 350, 'Tri faze · pomak 120°') +
      text(100, 100, 'u(t)', 18) + text(595, 225, 't', 18);
  },
  energy: () => path('M110 100v220h430', ink, 2) + rect(110, 150, 320, 170, '#d4ed9a', green) +
    text(270, 240, 'E = P · t', 30) + text(80, 155, 'P', 20) + text(430, 350, 't', 20),
  currentBars: () => bars(['Ib', 'In', 'Iz'], [180, 200, 240], green, ['18 A', '20 A', '24 A']) + text(330, 355, 'Ib ≤ In ≤ Iz'),
  correction: () => bars(['Iz tab.', 'Iz kor.'], [300, 216], blue, ['30 A', '21,6 A']) + text(330, 310, '30 A × 0,9 × 0,8 = 21,6 A'),
  voltageDrop: () => path('M100 100v220h440', ink, 2) + path('M120 140l380 120', red, 5) +
    path('M120 140h380m0 0v120', green, 2) + text(535, 210, 'ΔU', 24) +
    text(100, 80, 'U', 20) + text(430, 350, 'Duljina voda', 19),
  conduit: () => rect(100, 135, 440, 145, '#e9eedf') + [185, 320, 455].map((x) => circle(x, 205, 40, 'white', blue) + circle(x, 205, 18, '#d4ed9a', green)).join('') +
    text(320, 330, 'Cijev / kanal · vodovi · popunjenost'),
  cableLabel: () => rect(105, 140, 430, 100, '#e9eedf') + path('M115 170h410m-410 25h410m-410 25h410', green) +
    text(320, 120, 'Oznaka kabela', 24) + text(320, 285, 'Napon · broj žila · presjek') + text(320, 325, 'Izolacija · plašt · zaslon'),
  motor: () => circle(320, 220, 100, '#e9eedf') + circle(320, 220, 57, 'white', blue) +
    [0, 60, 120, 180, 240, 300].map((angle) => `<g transform="rotate(${angle} 320 220)">${rect(308, 130, 24, 24, '#d4ed9a', green)}</g>`).join('') +
    path('M270 220a50 50 0 0 1 80-40m-12-2 12 2-3 12', red) +
    text(320, 226, 'ROTOR', 18) + text(320, 350, 'Stator · okretno polje · klizanje'),
  motorTypes: () => [140, 320, 500].map((x, i) => circle(x, 210, 50, '#e9eedf') + text(x, 220, i === 2 ? 'M ⎓' : 'M ~', 29) +
    text(x, 300, ['3 faze', '1 faza', 'DC'][i], 21)).join(''),
  efficiency: () => arrow(65, 210, 235, 210, blue) + circle(320, 210, 60, '#e9eedf') + text(320, 220, 'M', 40) +
    arrow(385, 210, 555, 210) + arrow(320, 275, 320, 330, red) +
    text(150, 180, 'Pul', 24) + text(490, 180, 'Pizl', 24) + text(390, 335, 'Gubici', 19),
  heater: () => rect(185, 130, 270, 180, '#e9eedf') + path('M225 220h25v40h35v-40h35v40h35v-40h35', red, 5) +
    circle(320, 165, 20) + text(320, 173, 'T', 21) + text(320, 350, 'Grijač · termostat · toplinska zaštita'),
  fridge: () => {
    const components = [[140, 140, 'Kompresor'], [440, 140, 'Kondenzator'], [440, 290, 'Ekspanzija'], [140, 290, 'Isparivač']];
    return path('M180 140h220m40 40v70m-40 40H180m-40-40V180', blue) +
      components.map(([x, y, label]) => circle(x, y, 36, '#e9eedf') + text(x, y + 6, String(components.findIndex((item) => item[0] === x && item[1] === y) + 1), 23) + text(x, y + 61, label, 18)).join('') +
      path('M290 133l10 7-10 7m157 60-7 10-7-10m-150 87-10-7 10-7m-157-60 7-10 7 10', blue);
  },
  network: () => source(110, 210, true) + path('M140 210H310m0-90v180m0-180h180m-180 90h180m-180 90h180', blue) +
    [120, 210, 300].map((y) => lamp(515, y)).join('') + ground(110, 245) +
    text(320, 355, 'Izvor · razdioba · izlazni krugovi'),
  zones: () => rect(95, 110, 190, 205, '#e9eedf') + path('M120 135h140v155', blue, 5) +
    rect(355, 110, 190, 205, '#e9eedf') + path('M390 250q0 45 115 0v-40H390z', blue) +
    path('M380 150h135v140H380z', red, 2) + text(190, 350, 'Trasa voda', 21) + text(450, 350, 'Zone kade / tuša', 19),
  buildings: () => [125, 320, 515].map((x, i) => path(`M${x - 55} 290v-130h110v130zM${x - 65} 160l65-50 65 50`) +
    rect(x - 15, 240, 30, 50, '#e9eedf') + text(x, 340, ['Stan', 'Ured', 'Pogon'][i], 21)).join(''),
  hazards: () => path('M125 285q-65-45 0-140-5 50 35 65 20-40 5-60 80 95 10 130z', red, 5) +
    path('M410 130l105 175H305z', red, 5) + text(410, 260, 'Ex', 43, red) +
    text(140, 345, 'Požar', 23) + text(410, 345, 'Eksplozivna atmosfera', 18),
  lightUnits: () => lamp(320, 120) + [180, 250, 390, 460].map((x) => path(`M320 150L${x} 290`, '#cda541', 3)).join('') +
    `<ellipse cx="320" cy="300" rx="165" ry="24" fill="#fff0b9" stroke="#cda541" stroke-width="3"/>` +
    text(470, 165, 'Tok · lm', 20) + text(320, 350, 'Osvijetljenost površine · lx', 22),
  lightEfficiency: () => lamp(320, 210) + [0, 45, 90, 135, 180, 225, 270, 315].map((angle) =>
    `<g transform="rotate(${angle} 320 210)">${path('M320 170v-30', '#cda541')}</g>`).join('') +
    arrow(95, 210, 250, 210, blue) + arrow(390, 210, 545, 210, '#cda541') +
    text(150, 170, '12 W', 23) + text(490, 170, '1200 lm', 23) + text(320, 335, '100 lm/W', 27),
  lightQuality: () => `<defs><linearGradient id="temperature"><stop stop-color="#e9a95b"/><stop offset=".5" stop-color="#fff8df"/><stop offset="1" stop-color="#86b9df"/></linearGradient></defs>` +
    rect(90, 140, 460, 70, 'url(#temperature)') + text(145, 250, 'Toplije', 21) + text(495, 250, 'Hladnije', 21) +
    text(320, 305, 'Temperatura boje · K', 24) + text(320, 345, 'Boje · jednolikost · bliještanje', 19),
  lightingPlan: () => rect(150, 105, 340, 240, '#e9eedf') +
    [220, 320, 420].flatMap((x) => [160, 270].map((y) => lamp(x, y))).join('') +
    text(320, 375, 'Raspored svjetiljki i radna površina', 21),
  lampHousing: () => path('M200 150h240l35 85H165z') + lamp(320, 215) +
    path('M250 245l-30 70m100-70v70m70-70 30 70', '#cda541') +
    text(470, 130, 'Kućište · IP', 19) + text(320, 350, 'Izvor unutar svjetiljke', 21),
  conversion: () => source(115, 220, true) + arrow(150, 220, 235, 220, blue) + rect(250, 155, 140, 130, '#e9eedf') +
    text(320, 210, 'AC / DC', 27) + path('M285 245h70m-70 10h20m10 0h20m10 0h10') +
    arrow(405, 220, 480, 220) + battery(495, 145) + text(320, 350, 'Ispravljanje · filtriranje · stabilizacija'),
  rectifier: () => path('M160 220l160-100 160 100-160 100z', blue) +
    [-32, -148, -32, -148].map((angle, i) => `<g transform="translate(${[240, 400, 400, 240][i]} ${[170, 170, 270, 270][i]}) rotate(${angle})">${diode(0, 0)}</g>`).join('') +
    path('M60 220h100m320 0h100M320 120V110m0 210v30') + text(45, 225, '~', 29) +
    text(320, 105, '+', 26) + text(320, 377, '−', 26) + text(570, 225, '~', 29),
  upsTypes: () => source(95, 210, true) + arrow(125, 210, 215, 210, blue) + rect(230, 150, 180, 120, '#e9eedf') +
    text(320, 220, 'UPS', 36) + arrow(425, 210, 520, 210) + lamp(560, 210) +
    `<g transform="translate(295 300) scale(.5)">${battery(0, 0)}</g>` + path('M320 300v-30', green) + text(320, 120, 'Standby / interactive / online', 21),
  autonomy: () => battery(150, 145) + arrow(265, 220, 450, 220) + lamp(500, 220) +
    text(200, 330, '480 Wh', 24) + text(500, 330, '120 W', 24) + text(340, 155, 't = E / P', 25) + text(350, 270, 'Idealno 4 h', 22),
  backup: () => source(95, 160, true) + source(95, 300, true) + path('M125 160h140m-140 140h140M265 160l100 70M265 300l100-70M365 230h150', blue) +
    lamp(545, 230) + text(105, 105, 'Mreža', 21) + text(95, 365, 'Rezerva', 21) +
    text(345, 125, 'Projektirani preklop', 19),
  lightning: () => path('M130 310V205l170-100 170 100v105zM300 105V70m0 35h110v220', ink) +
    path('M410 110v210', green, 5) + ground(410, 320) +
    path('M490 85l-30 60h35l-45 70', '#cda541', 5) + text(275, 365, 'Hvataljka · odvod · uzemljivač', 21),
  lightningMethods: () => path('M90 315h460M320 315V140', ink) + circle(320, 185, 100, 'none', blue) +
    path('M320 140l-160 175m160-175 160 175', green, 3) + text(320, 365, 'Kugla · zaštitni kut · geometrija', 21),
  lpl: () => [0, 1, 2, 3].map((i) => path(`M${80 + i * 145} 140l55-20 55 20v85q-5 45-55 80-50-35-55-80z`, i === 0 ? green : blue) +
    text(135 + i * 145, 215, ['I', 'II', 'III', 'IV'][i], 28)).join('') + text(320, 360, 'Različiti projektni parametri', 21),
  earth: () => path('M70 180h500', green, 4) + path('M130 180v140m190-140v140m190-140v140', ink, 5) +
    path('M130 270h380', blue) + text(320, 150, 'Površina tla', 21) + text(320, 360, 'Štapni / povezani / temeljni uzemljivači', 19),
  earthMeasure: () => path('M90 255h470', green, 3) + [130, 320, 510].map((x) => path(`M${x} 255v65`, ink, 4)).join('') +
    circle(320, 150, 38) + text(320, 160, 'Ω', 31) + path('M285 170H130v85M355 170h155v85', blue) +
    text(320, 365, 'Mjerni sustav i pomoćne elektrode', 20),
  spd: () => path('M70 180h500', blue, 4) + rect(290, 220, 60, 70, '#e9eedf') + path('M320 180v40m0 70v30', green) +
    path('M300 260l40-20', green) + ground(320, 320) + lamp(555, 180) + text(420, 270, 'SPD', 26),
  compensation: () => path('M140 315h360V115z', blue, 4) + path('M140 315h360V230z', green, 4) +
    arrow(535, 120, 535, 228, red) + text(570, 180, 'Qc', 21) + text(320, 350, 'Ista P · smanjena induktivna Q', 21),
  capacitorConnections: () => path('M320 110l-135 220h270z', blue) +
    `<g transform="translate(228 220) rotate(-60)">${capacitor(0, 0)}</g><g transform="translate(412 220) rotate(60)">${capacitor(0, 0)}</g>` +
    capacitor(320, 330) + text(320, 380, 'Trokut · C u svakoj grani', 22),
  procedure: () => documentIcon(80, 135, 'Podaci') + documentIcon(270, 135, 'Postupak') + documentIcon(460, 135, 'Rezultat') +
    arrow(195, 210, 245, 210) + arrow(385, 210, 435, 210),
  antenna: () => path('M320 150v165m-90-155h180m-65 35h-50m-20 35h90m-70 35h50', ink) +
    path('M130 155q70 45 0 90m-30-105q100 60 0 120M510 155q-70 45 0 90m30-105q-100 60 0 120', blue) +
    text(320, 365, 'Frekvencija · usmjerenost · polarizacija', 20),
  splitter: () => path('M65 220h165m160 0h160M390 190l160-65M390 250l160 65', blue) + rect(230, 165, 160, 110, '#e9eedf') +
    text(310, 230, 'RAZDIOBA', 19) + text(320, 350, 'Ulaz → više izlaza', 23),
  signalLevel: () => path('M100 160h130v55h130v50h150', blue, 6) +
    text(125, 130, '70 dBµV', 21) + text(290, 190, '−8 dB', 21) + text(440, 245, '−4 dB', 21) + text(460, 315, '58 dBµV', 23),
  satellite: () => path('M175 140q150 20 140 165q-120-20-140-165z', blue, 4) + path('M250 235l100-95', ink, 4) +
    circle(350, 140, 15, '#e9eedf') + arrow(370, 155, 470, 220, blue) + rect(470, 220, 100, 70) +
    text(350, 110, 'LNB', 21) + text(520, 330, 'Prijamnik', 21),
  alarm: () => circle(120, 210, 35, '#e9eedf') + path('M100 210q20-35 40 0m-40 15q20-35 40 0', red) +
    path('M155 210h90m150 0h90', blue) + rect(245, 150, 150, 120, '#e9eedf') + text(320, 220, 'CENTRALA', 19) +
    path('M495 240q-5-65 35-65t35 65zM530 240v15', red) + text(120, 325, 'Detektor', 20) + text(530, 325, 'Dojava', 20),
  intercom: () => rect(100, 145, 100, 130, '#e9eedf') + circle(150, 190, 20) + circle(150, 245, 8) +
    path('M200 210h190', blue) + rect(390, 170, 130, 90) + path('M420 170v-35q35-55 70 0v35') +
    text(150, 325, 'Poziv / govor', 21) + text(455, 325, 'Brava', 21),
  video: () => rect(90, 150, 120, 75, '#e9eedf') + path('M210 170l35-20v75l-35-20') +
    arrow(255, 190, 390, 190, blue) + rect(400, 140, 160, 115) + path('M430 280h100m-50-25v25') +
    text(155, 325, 'Kamera', 21) + text(480, 325, 'Snimanje / prikaz', 20),
  phone: () => path('M100 150q-40 100 60 155l30-35-45-30-20 15q-25-30-20-65l25-10-15-45z', blue, 4) +
    path('M215 210h160', green) + circle(465, 210, 55, '#e9eedf') + text(465, 220, 'IP', 35) +
    text(320, 340, 'Telefonija preko odgovarajuće mreže'),
  media: () => [150, 320, 490].map((x, i) => circle(x, 220, 55, '#e9eedf') +
    (i === 2 ? circle(x, 220, 12, '#d4ed9a', green) : [x - 17, x + 17].map((cx) => circle(cx, 220, 13, '#d4ed9a', blue)).join('')) +
    text(x, 325, ['Parica', 'Zaslon', 'Optika'][i], 21)).join(''),
  bus: () => path('M80 250h480', green, 5) + [150, 320, 490].map((x, i) => path(`M${x} 250v-60`, green) +
    rect(x - 45, 120, 90, 70, '#e9eedf') + text(x, 165, ['S', 'A', 'N'][i], 27) +
    text(x, 330, ['Senzor', 'Aktuator', 'Napajanje'][i], 19)).join('') + text(320, 285, 'Sabirnica', 21),
  telegram: () => [0, 1, 2].map((i) => rect(80 + i * 160, 160, 160, 80, i % 2 ? '#e9eedf' : 'white') +
    text(160 + i * 160, 205, ['Adresa', 'Naredba', 'Podatak'][i], 21)).join('') +
    arrow(110, 290, 530, 290, green) + text(320, 345, 'Telegram · kompatibilna vrsta podatka'),
  addresses: () => rect(90, 150, 145, 100, '#e9eedf') + rect(405, 150, 145, 100, '#e9eedf') +
    text(162, 195, '1.1.1', 25) + text(477, 195, '1.1.2', 25) + path('M235 220h170', green) +
    text(320, 195, '1/0/1', 22, green) + text(320, 325, 'Fizički uređaji · grupna funkcija', 21),
  body: () => circle(320, 135, 25) + path('M320 160v100m0-70-65 45m65-45 65 45m-65 25-40 70m40-70 40 70', ink, 6) +
    path('M255 230l65-15v45l40 65', red, 4) + text(320, 375, 'Put struje · iznos · trajanje', 22),
  protection: () => [0, 1, 2].map((i) => path(`M${110 + i * 160} 135l50-15 50 15v95q-5 40-50 70-45-30-50-70z`, i === 1 ? blue : green) +
    text(160 + i * 160, 215, String(i + 1), 33)).join('') + text(320, 355, 'Osnovna · pri kvaru · dodatna', 21),
  conductors: () => [red, blue, green].map((color, i) => path(`M120 ${150 + i * 70}h400`, color, 7) +
    text(90, 158 + i * 70, ['L', 'N', 'PE'][i], 25) +
    (i === 2 ? ground(500, 290) : '')).join('') + text(320, 375, 'Funkcije vodiča; boja nije dokaz', 21),
  emergency: () => rect(120, 115, 140, 210, '#e9eedf') + rect(140, 145, 100, 140) +
    text(190, 225, '112', 37, red) + circle(450, 210, 75, 'white', red) +
    path('M400 155l100 110', red, 7) + text(450, 220, 'DODIR', 19) + text(320, 375, 'Najprije siguran pristup', 24),
  breaker: () => rect(230, 115, 180, 220, '#e9eedf') + rect(285, 190, 70, 80, 'white') +
    path('M300 210h40v40h-40z', ink, 4) + text(320, 155, 'In', 25) + text(460, 215, 'I–t', 22) +
    text(320, 375, 'Nazivna struja · karakteristika · prekid', 20),
  currentTime: () => path('M100 105v220h450', ink, 2) + path('M125 115q45 25 75 100t100 70h220', red, 5) +
    text(75, 115, 't', 22) + text(555, 335, 'I', 22) + text(320, 370, 'Vremensko-strujna karakteristika', 21),
  rcdTypes: () => path('M90 160h450m-450 90h450', green, 2) + path('M100 160q35-55 70 0t70 0t70 0t70 0t70 0', blue, 3) +
    path('M100 250q35-55 70 0h70q35-55 70 0h70q35-55 70 0', red, 3) +
    text(320, 330, 'Oblici diferencijalne struje', 23) + text(320, 370, 'Tipovi AC · A · F · B', 21),
  contacts: () => switchSymbol(190, 170) + text(190, 235, 'NO · bez pobude', 21) +
    switchSymbol(450, 170, true) + path('M447 152v36', ink) + text(450, 235, 'NC · bez pobude', 21) +
    rect(265, 290, 110, 55, '#e9eedf') + path('M215 317h50m110 0h50') + text(320, 380, 'Zavojnica', 21),
  relay: () => rect(250, 250, 140, 70, '#e9eedf') + path('M195 285h55m140 0h55', ink) +
    switchSymbol(320, 170) + `<path d="M320 170v80" fill="none" stroke="${blue}" stroke-width="2" stroke-dasharray="6 6"/>` +
    text(320, 120, 'Kontakti', 23) + text(320, 370, 'Zavojnica → promjena kontakata', 21),
  transmission: () => source(85, 220, true) + path('M115 220h90m70 0h90m70 0h100', blue) +
    circle(230, 220, 35) + circle(250, 220, 35, 'none', green) +
    circle(390, 220, 35) + circle(410, 220, 35, 'none', green) + lamp(535, 220) +
    text(230, 310, 'Transformacija', 19) + text(420, 350, 'Distribucija', 19),
  losses: () => rect(190, 150, 320, 55, blue, blue) + rect(190, 255, 80, 55, green, green) +
    text(115, 185, 'I²R', 25) + text(115, 290, 'I²R / 4', 23) +
    text(350, 187, '100%', 24, 'white') + text(230, 290, '25%', 21, 'white') +
    text(320, 360, 'Struja / 2 → gubici / 4', 24),
  ring: () => path('M80 150h210m-150 0v150m70-150v150M390 150h170v160H390z', blue) +
    [140, 210, 390, 560].map((x) => circle(x, 300, 8, '#d4ed9a', green)).join('') +
    text(180, 360, 'Radijalno', 23) + text(475, 360, 'Prstenasto', 23),
  cableAccessories: () => path('M90 190h460m-460 30h460m-460 30h460', blue, 5) +
    rect(255, 170, 130, 100, '#e9eedf') + rect(515, 180, 35, 80, '#e9eedf') +
    text(320, 310, 'Spojnica', 23) + text(500, 350, 'Završetak', 21),
};

const visualTypes = {
  'propisi-i-norme': ['documents', 'standards', 'documentCheck', 'documents', 'symbols', 'schemes'],
  'elektrotehnicka-mjerenja': ['meter', 'ohm', 'powerTriangle', 'phases', 'phases', 'energy'],
  'vodovi-i-pribor': ['cableLabel', 'correction', 'currentBars', 'voltageDrop', 'conduit', 'cableLabel'],
  'strojevi-i-uredaji': ['transmission', 'motor', 'motorTypes', 'efficiency', 'heater', 'fridge'],
  'vrste-instalacija': ['network', 'network', 'zones', 'buildings', 'motor', 'hazards'],
  'elektricna-rasvjeta': ['lightUnits', 'lightEfficiency', 'lightQuality', 'lightingPlan', 'lightEfficiency', 'lampHousing'],
  'rezervno-napajanje': ['conversion', 'rectifier', 'upsTypes', 'upsTypes', 'autonomy', 'backup'],
  'zastita-od-munje': ['lightning', 'lightningMethods', 'lpl', 'earth', 'earthMeasure', 'spd'],
  proracuni: ['phases', 'efficiency', 'compensation', 'capacitorConnections', 'lightingPlan', 'procedure'],
  'antenski-sustavi': ['media', 'antenna', 'splitter', 'splitter', 'signalLevel', 'satellite'],
  'slaba-struja': ['alarm', 'alarm', 'intercom', 'video', 'phone', 'media'],
  'pametne-kuce': ['bus', 'bus', 'telegram', 'addresses', 'bus', 'bus'],
  'zastitne-mjere': ['body', 'protection', 'protection', 'conductors', 'relay', 'emergency'],
  'sklopni-aparati': ['currentTime', 'breaker', 'relay', 'rcdTypes', 'contacts', 'relay'],
  'mreze-i-postrojenja': ['transmission', 'losses', 'ring', 'transmission', 'cableAccessories', 'transmission'],
  gospodarstvo: ['procedure', 'ring', 'compensation', 'procedure', 'cableAccessories', 'procedure', 'procedure', 'procedure', 'ring', 'autonomy'],
  'pravni-propisi': ['ring', 'procedure', 'relay', 'procedure', 'ring', 'procedure', 'procedure', 'relay', 'procedure', 'contacts'],
  'radna-pedagogija': ['procedure', 'relay', 'procedure', 'procedure', 'contacts', 'procedure', 'procedure', 'contacts', 'relay', 'procedure'],
};

export function drawExamIllustration(lessonId, index) {
  const type = visualTypes[lessonId]?.[index];
  const draw = drawings[type];
  if (!draw) throw new Error(`Nedostaje grafički prikaz za ${lessonId}, stavka ${index + 1}.`);
  return `<g data-illustration="${type}">${draw()}</g>`;
}
