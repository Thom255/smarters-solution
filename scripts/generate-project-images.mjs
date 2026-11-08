import { writeFileSync, mkdirSync } from 'node:fs';

mkdirSync('src/components/ui/project-images', { recursive: true });

function encodeSVG(svg, width, height, viewBox) {
  const cleaned = svg.replace(/\s+/g, ' ').trim();
  const wrapped = [
    '<svg xmlns="http://www.w3.org/2000/svg" width="',
    width,
    '" height="',
    height,
    '" viewBox="',
    viewBox,
    '">',
    cleaned,
    '</svg>'
  ].join('');
  return 'data:image/svg+xml,' + encodeURIComponent(wrapped);
}

const dashboardSVG = `
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#eef2ff"/>
      <stop offset="1" stop-color="#e0e7ff"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#22d3ee"/>
      <stop offset="1" stop-color="#0891b2"/>
    </linearGradient>
    <linearGradient id="screen" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="1" stop-color="#f5f7fb"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.75" cy="0.25" r="0.9">
      <stop offset="0" stop-color="#6366f1" stop-opacity="0.25"/>
      <stop offset="1" stop-color="#6366f1" stop-opacity="0"/>
    </radialGradient>
    <filter id="shadow" x="-30%" y="-10%" width="160%" height="130%">
      <feDropShadow dx="0" dy="18" stdDeviation="28" flood-color="#0b1226" flood-opacity="0.28"/>
    </filter>
  </defs>
  <rect width="1200" height="825" fill="url(#bg)"/>
  <rect width="1200" height="825" fill="url(#glow)"/>
  <g filter="url(#shadow)">
    <rect x="300" y="150" width="612" height="432" rx="22" fill="url(#screen)" stroke="#ffffff" stroke-opacity="0.7" stroke-width="2"/>
  </g>
  <rect x="300" y="150" width="612" height="432" rx="22" fill="none" stroke="#c7d2fe" stroke-opacity="0.5" stroke-width="1"/>
  <rect x="300" y="150" width="612" height="48" rx="22" fill="#1e1b4b"/>
  <rect x="300" y="180" width="612" height="18" fill="#1e1b4b"/>
  <circle cx="354" cy="174" r="6" fill="#ffffff"/>
  <rect x="378" y="171" width="140" height="7" rx="3.5" fill="#a5b4fc"/>
  <rect x="528" y="176" width="90" height="5" rx="2.5" fill="#3730a3"/>
  <rect x="630" y="176" width="90" height="5" rx="2.5" fill="#3730a3"/>
  <rect x="732" y="176" width="90" height="5" rx="2.5" fill="#3730a3"/>
  <rect x="300" y="198" width="612" height="1" fill="#312e81"/>
  <rect x="300" y="204" width="612" height="1" fill="#312e81" opacity="0.5"/>
  <rect x="308" y="224" width="112" height="30" rx="8" fill="url(#accent)"/>
  <rect x="430" y="224" width="456" height="30" rx="8" fill="#f5f7fb"/>
  <rect x="442" y="236" width="180" height="6" rx="3" fill="#d3dbe9"/>
  <rect x="442" y="248" width="90" height="6" rx="3" fill="#aab6cd"/>
  <rect x="308" y="270" width="546" height="236" rx="12" fill="#ffffff" stroke="#eaeef6" stroke-width="1"/>
  <rect x="308" y="270" width="546" height="34" fill="#eaeef6"/>
  <rect x="308" y="292" width="546" height="12" fill="#eaeef6"/>
  <text x="326" y="299" font-family="Sora, system-ui, sans-serif" font-size="12" font-weight="600" fill="#171f34">Inventory overview</text>
  <rect x="520" y="282" width="90" height="12" rx="6" fill="#c7d2fe"/>
  <rect x="332" y="316" width="84" height="92" rx="10" fill="#ffffff" stroke="#d3dbe9" stroke-width="1"/>
  <rect x="424" y="316" width="84" height="92" rx="10" fill="#ffffff" stroke="#d3dbe9" stroke-width="1"/>
  <rect x="516" y="316" width="84" height="92" rx="10" fill="#ffffff" stroke="#d3dbe9" stroke-width="1"/>
  <rect x="608" y="316" width="84" height="92" rx="10" fill="#ffffff" stroke="#d3dbe9" stroke-width="1"/>
  <rect x="324" y="326" width="52" height="6" rx="3" fill="#6366f1"/>
  <rect x="330" y="338" width="60" height="4" rx="2" fill="#d3dbe9"/>
  <rect x="330" y="348" width="44" height="3" rx="1.5" fill="#aab6cd"/>
  <rect x="324" y="404" width="68" height="4" rx="2" fill="#22d3ee"/>
  <rect x="324" y="412" width="48" height="3" rx="1.5" fill="#d3dbe9"/>
  <rect x="440" y="326" width="52" height="6" rx="3" fill="#6366f1"/>
  <rect x="446" y="338" width="60" height="4" rx="2" fill="#d3dbe9"/>
  <rect x="446" y="348" width="42" height="3" rx="1.5" fill="#aab6cd"/>
  <rect x="434" y="404" width="68" height="4" rx="2" fill="#6366f1"/>
  <rect x="434" y="412" width="48" height="3" rx="1.5" fill="#d3dbe9"/>
  <rect x="532" y="326" width="52" height="6" rx="3" fill="#6366f1"/>
  <rect x="538" y="338" width="60" height="4" rx="2" fill="#d3dbe9"/>
  <rect x="538" y="348" width="46" height="3" rx="1.5" fill="#aab6cd"/>
  <rect x="526" y="404" width="68" height="4" rx="2" fill="#22d3ee"/>
  <rect x="526" y="412" width="48" height="3" rx="1.5" fill="#d3dbe9"/>
  <rect x="624" y="326" width="52" height="6" rx="3" fill="#6366f1"/>
  <rect x="630" y="338" width="60" height="4" rx="2" fill="#d3dbe9"/>
  <rect x="630" y="348" width="40" height="3" rx="1.5" fill="#aab6cd"/>
  <rect x="618" y="404" width="68" height="4" rx="2" fill="#6366f1"/>
  <rect x="618" y="412" width="48" height="3" rx="1.5" fill="#d3dbe9"/>
  <rect x="308" y="522" width="546" height="1" fill="#eaeef6"/>
  <rect x="308" y="528" width="150" height="56" rx="8" fill="#f5f7fb" stroke="#eaeef6" stroke-width="1"/>
  <rect x="468" y="528" width="150" height="56" rx="8" fill="#f5f7fb" stroke="#eaeef6" stroke-width="1"/>
  <rect x="628" y="528" width="150" height="56" rx="8" fill="#f5f7fb" stroke="#eaeef6" stroke-width="1"/>
  <rect x="322" y="538" width="122" height="6" rx="3" fill="#6366f1"/>
  <rect x="322" y="548" width="80" height="4" rx="2" fill="#d3dbe9"/>
  <rect x="322" y="558" width="110" height="3" rx="1.5" fill="#22d3ee"/>
  <rect x="482" y="538" width="122" height="6" rx="3" fill="#6366f1"/>
  <rect x="482" y="548" width="74" height="4" rx="2" fill="#d3dbe9"/>
  <rect x="482" y="558" width="116" height="3" rx="1.5" fill="#22d3ee"/>
  <rect x="642" y="538" width="122" height="6" rx="3" fill="#6366f1"/>
  <rect x="642" y="548" width="70" height="4" rx="2" fill="#d3dbe9"/>
  <rect x="642" y="558" width="104" height="3" rx="1.5" fill="#22d3ee"/>
`.trim();

const portalSVG = `
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#eaeef6"/>
      <stop offset="1" stop-color="#e0e7ff"/>
    </linearGradient>
    <linearGradient id="brand" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#6366f1"/>
      <stop offset="1" stop-color="#4338ca"/>
    </linearGradient>
    <linearGradient id="screen" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="1" stop-color="#f5f7fb"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.25" cy="0.25" r="0.9">
      <stop offset="0" stop-color="#6366f1" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#6366f1" stop-opacity="0"/>
    </radialGradient>
    <filter id="shadow" x="-30%" y="-10%" width="160%" height="130%">
      <feDropShadow dx="0" dy="18" stdDeviation="28" flood-color="#0b1226" flood-opacity="0.28"/>
    </filter>
  </defs>
  <rect width="1200" height="825" fill="url(#bg)"/>
  <rect width="1200" height="825" fill="url(#glow)"/>
  <g filter="url(#shadow)">
    <rect x="300" y="150" width="612" height="432" rx="22" fill="url(#screen)" stroke="#ffffff" stroke-opacity="0.7" stroke-width="2"/>
  </g>
  <rect x="300" y="150" width="612" height="432" rx="22" fill="none" stroke="#c7d2fe" stroke-opacity="0.5" stroke-width="1"/>
  <rect x="300" y="150" width="612" height="48" rx="22" fill="#1e1b4b"/>
  <rect x="300" y="180" width="612" height="18" fill="#1e1b4b"/>
  <circle cx="354" cy="174" r="6" fill="#ffffff"/>
  <rect x="378" y="171" width="140" height="7" rx="3.5" fill="#a5b4fc"/>
  <rect x="528" y="176" width="90" height="5" rx="2.5" fill="#3730a3"/>
  <rect x="630" y="176" width="90" height="5" rx="2.5" fill="#3730a3"/>
  <rect x="732" y="176" width="90" height="5" rx="2.5" fill="#3730a3"/>
  <rect x="300" y="198" width="612" height="1" fill="#312e81"/>
  <rect x="300" y="204" width="612" height="1" fill="#312e81" opacity="0.5"/>
  <rect x="308" y="224" width="320" height="30" rx="8" fill="url(#brand)"/>
  <rect x="636" y="224" width="222" height="30" rx="8" fill="#f5f7fb"/>
  <rect x="652" y="236" width="150" height="6" rx="3" fill="#d3dbe9"/>
  <rect x="652" y="248" width="80" height="6" rx="3" fill="#aab6cd"/>
  <rect x="308" y="270" width="546" height="220" rx="12" fill="#ffffff" stroke="#eaeef6" stroke-width="1"/>
  <rect x="308" y="270" width="546" height="74" fill="#f5f7fb"/>
  <rect x="308" y="330" width="546" height="12" fill="#f5f7fb"/>
  <rect x="332" y="284" width="52" height="52" rx="10" fill="#eef2ff" stroke="#c7d2fe" stroke-width="1"/>
  <path d="M344 308 l8 -9 l8 9 l16 -13 l-13 18 z" fill="#6366f1"/>
  <rect x="400" y="284" width="52" height="52" rx="10" fill="#ffffff" stroke="#d3dbe9" stroke-width="1"/>
  <rect x="414" y="298" width="24" height="3" rx="1.5" fill="#6366f1"/>
  <rect x="414" y="306" width="28" height="3" rx="1.5" fill="#aab6cd"/>
  <rect x="414" y="314" width="20" height="3" rx="1.5" fill="#aab6cd"/>
  <rect x="468" y="284" width="52" height="52" rx="10" fill="#ffffff" stroke="#d3dbe9" stroke-width="1"/>
  <rect x="478" y="292" width="32" height="6" rx="3" fill="#22d3ee"/>
  <rect x="478" y="302" width="32" height="18" rx="3" fill="#f5f7fb" stroke="#d3dbe9" stroke-width="1"/>
  <circle cx="494" cy="298" r="9" fill="#eef2ff" stroke="#c7d2fe" stroke-width="1"/>
  <path d="M509 298 l17 0 l-6 10 l13 0 l-6 -10 z" fill="#22d3ee"/>
  <circle cx="494" cy="330" r="3.5" fill="#f59e0b"/>
  <rect x="538" y="284" width="62" height="52" rx="10" fill="#ffffff" stroke="#d3dbe9" stroke-width="1"/>
  <rect x="550" y="296" width="40" height="3" rx="1.5" fill="#6366f1"/>
  <rect x="550" y="304" width="48" height="3" rx="1.5" fill="#aab6cd"/>
  <rect x="550" y="312" width="38" height="3" rx="1.5" fill="#aab6cd"/>
  <rect x="550" y="320" width="48" height="3" rx="1.5" fill="#22d3ee"/>
  <rect x="308" y="504" width="546" height="1" fill="#eaeef6"/>
  <rect x="308" y="510" width="128" height="62" rx="8" fill="#f5f7fb" stroke="#eaeef6" stroke-width="1"/>
  <rect x="448" y="510" width="128" height="62" rx="8" fill="#f5f7fb" stroke="#eaeef6" stroke-width="1"/>
  <rect x="588" y="510" width="128" height="62" rx="8" fill="#f5f7fb" stroke="#eaeef6" stroke-width="1"/>
  <rect x="322" y="520" width="100" height="6" rx="3" fill="#6366f1"/>
  <rect x="322" y="532" width="64" height="4" rx="2" fill="#d3dbe9"/>
  <rect x="322" y="542" width="50" height="4" rx="2" fill="#aab6cd"/>
  <rect x="322" y="552" width="88" height="3" rx="1.5" fill="#22d3ee"/>
  <rect x="462" y="520" width="100" height="6" rx="3" fill="#6366f1"/>
  <rect x="462" y="532" width="60" height="4" rx="2" fill="#d3dbe9"/>
  <rect x="462" y="542" width="46" height="4" rx="2" fill="#aab6cd"/>
  <rect x="462" y="552" width="100" height="3" rx="1.5" fill="#22d3ee"/>
  <rect x="602" y="520" width="100" height="6" rx="3" fill="#6366f1"/>
  <rect x="602" y="532" width="56" height="4" rx="2" fill="#d3dbe9"/>
  <rect x="602" y="542" width="42" height="4" rx="2" fill="#aab6cd"/>
  <rect x="602" y="552" width="84" height="3" rx="1.5" fill="#22d3ee"/>
`.trim();

const mobileSVG = `
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#a5f3fc"/>
      <stop offset="1" stop-color="#e0e7ff"/>
    </linearGradient>
    <linearGradient id="phone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0b1226"/>
      <stop offset="1" stop-color="#1e1b4b"/>
    </linearGradient>
    <linearGradient id="screen" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#eef2ff"/>
      <stop offset="1" stop-color="#ffffff"/>
    </linearGradient>
    <linearGradient id="brand" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#6366f1"/>
      <stop offset="1" stop-color="#4338ca"/>
    </linearGradient>
    <linearGradient id="product1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fef3c7"/>
      <stop offset="1" stop-color="#fbbf24"/>
    </linearGradient>
    <linearGradient id="product2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#e0e7ff"/>
      <stop offset="1" stop-color="#6366f1"/>
    </linearGradient>
    <linearGradient id="product3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#86efac"/>
      <stop offset="1" stop-color="#22c55e"/>
    </linearGradient>
    <filter id="shadow" x="-30%" y="-10%" width="160%" height="130%">
      <feDropShadow dx="0" dy="20" stdDeviation="30" flood-color="#0b1226" flood-opacity="0.32"/>
    </filter>
  </defs>
  <rect width="1200" height="825" fill="url(#bg)"/>
  <rect x="390" y="120" width="432" height="588" rx="140" fill="url(#phone)" filter="url(#shadow)"/>
  <rect x="390" y="120" width="432" height="588" rx="140" fill="none" stroke="#3730a3" stroke-opacity="0.5" stroke-width="1"/>
  <rect x="390" y="300" width="432" height="248" rx="14" fill="url(#screen)"/>
  <rect x="390" y="300" width="432" height="248" rx="14" fill="none" stroke="#ffffff" stroke-opacity="0.5" stroke-width="1"/>
  <rect x="418" y="196" width="30" height="6" rx="3" fill="#312e81"/>
  <rect x="456" y="196" width="30" height="6" rx="3" fill="#312e81"/>
  <circle cx="600" cy="213" r="4" fill="#312e81"/>
  <rect x="390" y="296" width="432" height="6" fill="#0b1226"/>
  <rect x="406" y="322" width="244" height="28" rx="8" fill="url(#brand)"/>
  <rect x="420" y="332" width="200" height="6" rx="3" fill="#ffffff" opacity="0.35"/>
  <rect x="420" y="342" width="130" height="4" rx="2" fill="#c7d2fe"/>
  <rect x="656" y="322" width="70" height="28" rx="8" fill="#ffffff"/>
  <path d="M700 340 l8 -5 q4 -7 12 0 l8 5 q4 7 0 12 l-16 0 q-8 -5 -12 -12 z" fill="#4f46e5"/>
  <rect x="398" y="362" width="332" height="203" rx="10" fill="#ffffff" stroke="#eaeef6" stroke-width="1"/>
  <rect x="414" y="376" width="104" height="80" rx="8" fill="url(#product1)"/>
  <circle cx="466" cy="400" r="18" fill="#ffffff"/>
  <circle cx="466" cy="400" r="12" fill="#fcd34d"/>
  <circle cx="466" cy="400" r="5" fill="#fbbf24"/>
  <rect x="430" y="440" width="72" height="5" rx="2.5" fill="#171f34"/>
  <rect x="434" y="452" width="56" height="3" rx="1.5" fill="#aab6cd"/>
  <rect x="528" y="376" width="104" height="80" rx="8" fill="url(#product2)"/>
  <path d="M570 402 l-16 0 l8 -14 l16 0 l-8 14 z" fill="#ffffff"/>
  <rect x="544" y="440" width="72" height="5" rx="2.5" fill="#171f34"/>
  <rect x="548" y="452" width="56" height="3" rx="1.5" fill="#aab6cd"/>
  <rect x="642" y="376" width="104" height="80" rx="8" fill="url(#product3)"/>
  <circle cx="694" cy="400" r="18" fill="#ffffff"/>
  <path d="M684 400 l10 0 l-5 8 l5 7 l-10 0 z" fill="#4ade80"/>
  <rect x="658" y="440" width="72" height="5" rx="2.5" fill="#171f34"/>
  <rect x="662" y="452" width="56" height="3" rx="1.5" fill="#aab6cd"/>
  <rect x="410" y="494" width="104" height="62" rx="8" fill="#ffffff" stroke="#eaeef6" stroke-width="1"/>
  <rect x="522" y="494" width="104" height="62" rx="8" fill="#ffffff" stroke="#eaeef6" stroke-width="1"/>
  <rect x="634" y="494" width="104" height="62" rx="8" fill="#ffffff" stroke="#eaeef6" stroke-width="1"/>
  <rect x="420" y="504" width="84" height="6" rx="3" fill="#6366f1"/>
  <rect x="420" y="514" width="56" height="3" rx="1.5" fill="#d3dbe9"/>
  <rect x="420" y="524" width="78" height="3" rx="1.5" fill="#aab6cd"/>
  <rect x="428" y="534" width="50" height="3" rx="1.5" fill="#22d3ee"/>
  <rect x="532" y="504" width="84" height="6" rx="3" fill="#6366f1"/>
  <rect x="532" y="514" width="56" height="3" rx="1.5" fill="#d3dbe9"/>
  <rect x="532" y="524" width="70" height="3" rx="1.5" fill="#aab6cd"/>
  <rect x="532" y="534" width="50" height="3" rx="1.5" fill="#22d3ee"/>
  <rect x="644" y="504" width="84" height="6" rx="3" fill="#6366f1"/>
  <rect x="644" y="514" width="56" height="3" rx="1.5" fill="#d3dbe9"/>
  <rect x="644" y="524" width="60" height="3" rx="1.5" fill="#aab6cd"/>
  <rect x="644" y="534" width="50" height="3" rx="1.5" fill="#22d3ee"/>
`.trim();

function writeModule(path, exportName, dataURI) {
  const file =
    `const src = ${JSON.stringify(dataURI)};\nexport const ${exportName} = src;\n`;
  writeFileSync(path, file, 'utf8');
}

writeModule(
  'src/components/ui/project-images/dashboard.ts',
  'dashboardImage',
  encodeSVG(dashboardSVG, '1200', '825', '0 0 1200 825')
);

writeModule(
  'src/components/ui/project-images/portal.ts',
  'portalImage',
  encodeSVG(portalSVG, '1200', '825', '0 0 1200 825')
);

writeModule(
  'src/components/ui/project-images/mobile.ts',
  'mobileImage',
  encodeSVG(mobileSVG, '1200', '825', '0 0 1200 825')
);

console.log('Generated project image modules from clean SVG source.');
