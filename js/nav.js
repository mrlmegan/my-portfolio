// the hand-drawn things: five doodles under the work list (the
// notebook, which opens the about, then email, linkedin, github (a laptop) and the résumé). all drawn on
// the same 160 × 140 grid as the notebook, in the same line, run through the same boil so
// they wobble like ink. each has a small move on hover, and its name shows in a tag.
// on the 404 page they lead back to the home page.
const BOIL = `
  <svg class="defs" width="0" height="0" aria-hidden="true" focusable="false">
    <filter id="boil" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="1" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8"/>
    </filter>
  </svg>`;

// the parts that move have their own class; .f paths are filled with the page colour
export const DOODLES = {
  about: `
    <g class="nb__photo"><path class="f" d="M112 50 L146 56 L140 98 L106 92 Z"/><path d="M114 55 L141 60 L137 86 L110 81 Z"/></g>
    <path class="f" d="M34 26 H128 Q132 26 132 30 V128 Q132 132 128 132 H34"/>
    <path d="M30 23 H125 Q129 23 129 27 V127"/>
    <g class="nb__cover">
      <rect class="f" x="26" y="18" width="100" height="108" rx="4"/>
      <rect x="50" y="40" width="56" height="24" rx="2"/>
      <path d="M57 49 C64 47 72 51 80 48 C88 46 94 50 99 48"/><path d="M57 56 C63 55 69 57 76 55"/>
      <path d="M112 18 V126"/>
      <path class="f" d="M96 12 L120 20 L116 31 L92 23 Z"/>
      <path d="M95 104 C95 99 101 98 103 102 C105 98 111 99 111 104 C111 109 103 114 103 114 C103 114 95 109 95 104 Z"/>
      <path d="M46 92 L48 98 L54 98 L49 102 L51 108 L46 104 L41 108 L43 102 L38 98 L44 98 Z"/>
    </g>
    <path d="M22 32 C17 32 17 38 22 38 H31 M22 48 C17 48 17 54 22 54 H31 M22 64 C17 64 17 70 22 70 H31 M22 80 C17 80 17 86 22 86 H31 M22 96 C17 96 17 102 22 102 H31 M22 112 C17 112 17 118 22 118 H31"/>`,

  email: `
    <rect class="f" x="18" y="44" width="124" height="82" rx="5"/>
    <g class="em__letter">
      <rect class="f" x="32" y="30" width="96" height="74" rx="3"/>
      <path d="M44 46 H96 M44 56 H116 M44 66 H108 M44 76 H88"/>
      <path d="M106 84 C106 80 111 79 112.5 82.5 C114 79 119 80 119 84 C119 88 112.5 92 112.5 92 C112.5 92 106 88 106 84 Z"/>
    </g>
    <path class="f" d="M18 60 L80 96 L142 60 V121 Q142 126 137 126 H23 Q18 126 18 121 Z"/>
    <path d="M18 126 L66 88 M142 126 L94 88"/>
    <g class="em__flap">
      <path class="f" d="M18 49 Q18 44 23 44 H137 Q142 44 142 49 L80 88 Z"/>
      <circle class="f" cx="80" cy="82" r="9"/>
      <path d="M76 82 C76 79.5 79 79 80 81 C81 79 84 79.5 84 82 C84 84.5 80 87 80 87 C80 87 76 84.5 76 82 Z"/>
    </g>
    <rect x="114" y="98" width="18" height="20" rx="1.5" stroke-dasharray="2.5 2.5"/>
    <path d="M117 114 L121 107 L124 111 L126 108 L129 114"/>`,

  linkedin: `
    <path d="M60 0 L74 30 M100 0 L86 30"/>
    <g class="li__card">
      <rect class="f" x="70" y="24" width="20" height="12" rx="3"/>
      <rect class="f" x="42" y="34" width="76" height="100" rx="9"/>
      <rect x="68" y="41" width="24" height="5" rx="2.5"/>
      <circle class="f" cx="80" cy="66" r="12"/>
      <path d="M74 70 C76 73 84 73 86 70 M75.5 63 V64.5 M84.5 63 V64.5"/>
      <path d="M58 89 H102 M64 97 H96"/>
      <rect x="62" y="104" width="36" height="22" rx="4"/>
      <path d="M70 113 V121 M70 108.5 V109 M76 121 V113 M76 116 C77 112 84 112 84 116 V121"/>
      <path d="M88 108 V109.5"/>
    </g>`,

  github: `
    <rect class="f" x="28" y="18" width="104" height="74" rx="7"/>
    <rect x="37" y="27" width="86" height="56" rx="2"/>
    <path d="M44 34 H48 M52 34 H56 M60 34 H64"/>
    <path class="lt__code" pathLength="1" d="M47 45 L55 51 L47 57 M61 57 H75 M47 67 H95 M47 75 H83"/>
    <path class="lt__cursor" d="M100 67 V73"/>
    <path class="f" d="M14 102 H146 L137 116 Q136 118 133 118 H27 Q24 118 23 116 Z"/>
    <path d="M28 92 L14 102 M132 92 L146 102 M68 110 H92"/>`,

  resume: `
    <rect class="f" x="34" y="18" width="92" height="116" rx="7"/>
    <g class="rs__page">
      <rect class="f" x="45" y="32" width="70" height="92" rx="2"/>
      <rect x="53" y="42" width="18" height="18" rx="2"/>
      <circle cx="62" cy="48.5" r="3.2"/><path d="M56 59 C57 54 67 54 68 59"/>
      <path d="M77 46 H106 M77 54 H98"/>
      <path class="rs__lines" pathLength="1" d="M53 72 H107 M53 81 H101 M53 90 H107 M53 99 H93"/>
      <path d="M100 108 L101.5 112 L106 112 L102.5 114.5 L104 119 L100 116.2 L96 119 L97.5 114.5 L94 112 L98.5 112 Z"/>
    </g>
    <rect class="f" x="62" y="10" width="36" height="16" rx="4"/>
    <circle cx="80" cy="15" r="2.5"/>`,
};

export const doodle = (k) => `<svg viewBox="0 0 160 140" aria-hidden="true"><g class="doodle__lines">${DOODLES[k]}</g></svg>`;

const NAMES = { about: "about me", email: "email", linkedin: "linkedin", github: "github", resume: "résumé" };

// the same five, as plain line icons, for the folded bar
const ICONS = {
  about: `<path d="M4 2.5 H12.5 V13.5 H4 C3.2 13.5 2.8 13 2.8 12.3 V3.7 C2.8 3 3.2 2.5 4 2.5 Z M5.5 2.5 V13.5 M7.5 5.5 H10.5"/>`,
  email: `<path d="M2 4 H14 V12 H2 Z M2 4.5 L8 9 L14 4.5"/>`,
  linkedin: `<path d="M3 4.5 H13 V13.5 H3 Z M6.5 4.5 V2.5 H9.5 V4.5 M5.5 11.5 C5.8 10.2 6.8 9.6 8 9.6 C9.2 9.6 10.2 10.2 10.5 11.5 M8 8.4 A1.3 1.3 0 1 0 8 5.8 A1.3 1.3 0 1 0 8 8.4 Z"/>`,
  github: `<path d="M3.5 4 H12.5 V10.5 H3.5 Z M1.8 12.5 H14.2 M6.5 6.2 L5.2 7.3 L6.5 8.4 M9.5 6.2 L10.8 7.3 L9.5 8.4"/>`,
  resume: `<path d="M4 2 H10 L13 5 V14 H4 Z M10 2 V5 H13 M6 8 H11 M6 10.5 H10"/>`,
};

export function renderNav() {
  const mount = document.getElementById("site-out");
  if (!mount) return;
  const home = document.body.dataset.page === "home" ? "" : "index.html";
  mount.innerHTML = BOIL + Object.keys(DOODLES).map((k) => `
    <a class="doodle doodle--${k}" href="${home}#${k}" data-page="${k}" aria-label="${NAMES[k]}" data-tip="${NAMES[k]}">${doodle(k)}</a>`).join("");
  const rail = document.getElementById("rail-icons");
  if (rail) rail.innerHTML = Object.keys(ICONS).map((k) => `
    <a class="rail__i" href="${home}#${k}" data-page="${k}" aria-label="${NAMES[k]}" data-tip="${NAMES[k]}"><svg class="i" viewBox="0 0 16 16" aria-hidden="true">${ICONS[k]}</svg></a>`).join("");
}
