// 1P: me as a pixel character, drawn the same way as the industry panel sprites.
// one character per pixel; the eyes are their own group so they can blink.
const MAP = [
  "........OOOOOOOO........",
  "......OOHHHHHHHHOO......",
  ".....OHHHHHHHHHHHHO.....",
  "....OHHHHHHhhHHHHHHO....",
  "...OHHHHHHhSShHHHHHHO...",
  "...OHHHHHSSSSSSHHHHHO...",
  "..OHHHHSSSSSSSSSSHHHHO..",
  "..OHHHSSSSSSSSSSSSHHHO..",
  "..OHHHSDDSSSSSSDDSHHHO..",
  "..OHHHSeeSSSSSSeeSHHHO..",
  "..OHHHSeeSSSSSSeeSHHHO..",
  "..OHHHPSSSSssSSSSPHHHO..",
  "..OHHHSSSSSMMSSSSSHHHO..",
  "..OHHHHsSSSSSSSSsHHHHO..",
  "..OHHHHHssSSSSssHHHHHO..",
  "..OHHHHHHOsSSsOHHHHHHO..",
  ".OHHHHHBBBBBBBBBBHHHHHO.",
  ".OHHHHBBBBBBBBBBBBHHHHO.",
  ".OHHHHBBbBBBBBBbBBHHHHO.",
  ".OHHHHBBbBBBBBBbBBHHHHO.",
  "..OHHHBBBBBBBBBBBBHHHO..",
  "..OOOSBBBBBBBBBBBBSOOO..",
  "....OSBBBBBBBBBBBBSO....",
  "....OOLLLLLLLLLLLLOO....",
  ".....OLLLLLOOLLLLLO.....",
  ".....OLLLLO..OLLLLO.....",
  ".....OKKKKO..OKKKKO.....",
  "....OKKKKKO..OKKKKKO....",
  ".....OOOOO....OOOOO.....",
];
// the second step of the walk: same body, legs mid-stride
const STRIDE = [
  "....OOLLLLLLLLLLLLOO....",
  "....OLLLLLOOOLLLLLO.....",
  "...OLLLLO....OLLLLO.....",
  "...OKKKKO.....OKKKKO....",
  "..OKKKKKO.....OKKKKKO...",
  "...OOOOO.......OOOOO....",
];
const LEGS_FROM = 23;
const COL = {
  O: "#1a1320", H: "#231a1f", h: "#4a3a42", S: "#f3d2bc", s: "#dcae95", D: "#231a1f",
  e: "#1a1320", P: "#f0a3c4", M: "#c7697b", B: "#16141a", b: "#2f2b36", L: "#2a2a33", K: "#ea9cc4",
};

export function spriteSVG(label = "pixel art of megan: long dark hair, black top") {
  const rects = { body: [], eyes: [], legsA: [], legsB: [] };
  const px = (x, y, c) => `<rect x="${x}" y="${y}" width="1" height="1" fill="${COL[c]}"/>`;
  MAP.forEach((row, y) => [...row].forEach((c, x) => {
    if (!COL[c]) return;
    if (y >= LEGS_FROM) rects.legsA.push(px(x, y, c));
    else (c === "e" ? rects.eyes : rects.body).push(px(x, y, c));
  }));
  STRIDE.forEach((row, i) => [...row].forEach((c, x) => { if (COL[c]) rects.legsB.push(px(x, LEGS_FROM + i, c)); }));
  // a white glint in each eye
  rects.eyes.push(`<rect x="8" y="9" width="1" height="1" fill="#fff"/><rect x="16" y="9" width="1" height="1" fill="#fff"/>`);
  return `<svg class="sprite" viewBox="0 -1 24 31" shape-rendering="crispEdges" role="img" aria-label="${label}">
    <ellipse cx="12" cy="29.2" rx="8" ry="1.1" fill="rgba(0,0,0,.25)"/>
    <g class="sprite__legs sprite__legs--a">${rects.legsA.join("")}</g>
    <g class="sprite__legs sprite__legs--b">${rects.legsB.join("")}</g>
    <g class="sprite__body">${rects.body.join("")}<g class="sprite__eyes">${rects.eyes.join("")}</g>
      <g class="sprite__lids">${[7, 8, 15, 16].map((x) => `<rect x="${x}" y="9" width="1" height="2" fill="${COL.S}"/>`).join("")}</g></g>
  </svg>`;
}
