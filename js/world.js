/*
  THE WORLD OF ERITHAEL — interactive political map
  Terrain-traced boundaries preserve the existing territory IDs.
  Working geographic labels are not official kingdom names.
*/

const territoryData = {
  "kingdom-northeast": {
    "name": "The Crestara Kingdom",
    "type": "Kingdom",
    "status": "The Kingdom of the Heavens",
    "description": "A realm of towering mountains and verdant valleys, with a celestial heritage.",
    "capital": "Paravel",
    "ruler": "Not yet established",
    "notes": "The Kingdom of the Heavens"
  },
  "kingdom-west-central": {
    "name": "Atrical Region",
    "type": "Kingdom",
    "status": "Working geographic name",
    "description": "Atrical and Everlight occupy the wooded valley and river country east of the mountain chain.",
    "capital": "Not yet established",
    "ruler": "Not yet established",
    "notes": "Official kingdom name and public lore await confirmation."
  },
  "kingdom-central": {
    "name": "Garn's Hill and Greylake Region",
    "type": "Kingdom",
    "status": "Working geographic name",
    "description": "Garn's Hill and Greylake sit in the same hill country, separated from neighbouring kingdoms by river and woodland frontiers.",
    "capital": "Garn\u0027s Hill",
    "ruler": "Not yet established",
    "notes": "Official kingdom name and public lore await confirmation."
  },
  "kingdom-southeast": {
    "name": "The Illumarion Kingdom",
    "type": "Kingdom",
    "status": "The Kingdom of Light",
    "description": "A radiant realm of fertile river-fed lands, guided by philosophical leadership, structured governance, enlightenment and unity.",
    "capital": "Luminar",
    "ruler": "Not yet established",
    "notes": "The Kingdom of Light."
  },
  "kingdom-southwest": {
    "name": "The Eldrithar Kingdom",
    "type": "Kingdom",
    "status": "Crown of the Mystic Vale",
    "description": "A realm celebrated for ancient nobility, radiance, prosperity and harmony.",
    "capital": "Aurilon",
    "ruler": "Not yet established",
    "notes": "Crown of the Mystic Vale"
  },
  "free-city-northwest": {
    "name": "Velonar",
    "type": "Free City",
    "status": "Boundary draft",
    "description": "Velonar is bounded by the mountain pass and the adjoining upland slopes.",
    "capital": "Velonar",
    "ruler": "Not yet established",
    "notes": "Public lore and governing body await confirmation."
  },
  "free-city-west": {
    "name": "Ront",
    "type": "Free City",
    "status": "Boundary draft",
    "description": "Ront lies along the eastern lakeshore, between the swamp edge to the north and the tributary and woodland to the east. The swamp itself is excluded.",
    "capital": "Ront",
    "ruler": "Not yet established",
    "notes": "Public lore and governing body await confirmation."
  },
  "free-city-southwest": {
    "name": "Southwestern Free City",
    "type": "Free City",
    "status": "Boundary draft",
    "description": "The independent settlement occupies the enclosed green valley between the surrounding mountain slopes. Official name awaiting confirmation.",
    "capital": "The settlement itself",
    "ruler": "Not yet established",
    "notes": "Public lore and governing body await confirmation."
  },
  "free-city-east": {
    "name": "Deephaven",
    "type": "Free City",
    "status": "Boundary draft",
    "description": "Deephaven’s jurisdiction occupies the coastal plain and nearby hills, bounded by the sea and local terrain.",
    "capital": "Deephaven",
    "ruler": "Not yet established",
    "notes": "Public lore and governing body await confirmation."
  }
};

// Confirmed settlement coordinates should be added here later.
// Coordinates use the 938 x 931 SVG viewBox, not screen pixels.
// Example: { name: "Velonar", x: 420, y: 530, type: "City" }
const landmarks = [
  {
    "name": "Velonar",
    "x": 391.58,
    "y": 425.22,
    "type": "Free City"
  },
  {
    "name": "Paravel",
    "x": 625.33,
    "y": 393.88,
    "type": "Capital City"
  },
  {
    "name": "Athmyr",
    "x": 657.65,
    "y": 431.18,
    "type": "Village"
  },
  {
    "name": "Ront",
    "x": 239.01,
    "y": 579.64,
    "type": "Free City"
  },
  {
    "name": "Atrical",
    "x": 390.08,
    "y": 567.7,
    "type": "City"
  },
  {
    "name": "Everlight",
    "x": 473.51,
    "y": 593.81,
    "type": "Village"
  },
  {
    "name": "Garn's Hill",
    "x": 543.41,
    "y": 598.29,
    "type": "Capital City"
  },
  {
    "name": "Greylake",
    "x": 638.86,
    "y": 608.73,
    "type": "Village"
  },
  {
    "name": "Deephaven",
    "x": 836.53,
    "y": 679.6,
    "type": "Free City"
  },
  {
    "name": "Luminar",
    "x": 646.38,
    "y": 697.5,
    "type": "Capital City"
  },
  {
    "name": "Wulden",
    "x": 698.24,
    "y": 690.04,
    "type": "Village"
  },
  {
    "name": "Whitegrove",
    "x": 544.16,
    "y": 704.22,
    "type": "Village"
  },
  {
    "name": "Derithel",
    "x": 638.11,
    "y": 777.33,
    "type": "Town"
  },
  {
    "name": "Kul Morut",
    "x": 414.88,
    "y": 798.96,
    "type": "Town"
  },
  {
    "name": "Twinbridge",
    "x": 313.42,
    "y": 822.83,
    "type": "Settlement"
  },
  {
    "name": "Aurilon",
    "x": 401.36,
    "y": 857.89,
    "type": "Capital City"
  },
  {
    "name": "Goldshore",
    "x": 443.45,
    "y": 900.41,
    "type": "Settlement"
  },
  {
    "name": "Caranath",
    "x": 767.39,
    "y": 566.21,
    "type": "Town"
  },
  {
    "name": "Culthyrus",
    "x": 217.21,
    "y": 716.9,
    "type": "Settlement"
  }
];

const settlements = landmarks.map(place => place.name).sort((a,b) => a.localeCompare(b));

const viewport = document.getElementById("mapViewport");
const mapWorld = document.getElementById("mapWorld");
const svg = document.getElementById("worldMap");
const detailContent = document.getElementById("detailContent");
const zoomReadout = document.getElementById("zoomReadout");
const mapHint = document.getElementById("mapHint");

let mapMode = "political";
let scale = 1;
let offsetX = 0;
let offsetY = 0;
let dragging = false;
let dragMoved = false;
let startX = 0;
let startY = 0;
let startOffsetX = 0;
let startOffsetY = 0;

function renderTransform() {
  const tip = document.getElementById("geoTooltip");
  if (tip) tip.hidden = true;
  mapWorld.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`;
  const regional = scale >= 1.7;
  mapWorld.classList.toggle("regional", regional);
  zoomReadout.textContent = `${regional ? "Regional view" : "World view"} · ${Math.round(scale * 100)}%`;
  mapHint.textContent = mapMode === "geography"
    ? "Hover over a landform or waterway, then click to open its entry. Scroll to zoom; drag to pan."
    : regional
    ? "Political territories are hidden at this scale. Select a settlement to inspect it."
    : "Select a highlighted territory. Zoom in to reveal settlements.";
}

function zoomAt(nextScale, clientX, clientY) {
  const rect = viewport.getBoundingClientRect();
  const px = clientX - rect.left;
  const py = clientY - rect.top;
  const worldX = (px - offsetX) / scale;
  const worldY = (py - offsetY) / scale;
  scale = Math.max(1, Math.min(5, nextScale));
  offsetX = px - worldX * scale;
  offsetY = py - worldY * scale;
  renderTransform();
}

function resetMap() {
  scale = 1;
  offsetX = 0;
  offsetY = 0;
  renderTransform();
}

document.getElementById("zoomIn").addEventListener("click", () => {
  const r = viewport.getBoundingClientRect();
  zoomAt(scale * 1.25, r.left + r.width / 2, r.top + r.height / 2);
});
document.getElementById("zoomOut").addEventListener("click", () => {
  const r = viewport.getBoundingClientRect();
  zoomAt(scale / 1.25, r.left + r.width / 2, r.top + r.height / 2);
});
document.getElementById("resetMap").addEventListener("click", resetMap);

viewport.addEventListener("wheel", event => {
  event.preventDefault();
  zoomAt(scale * (event.deltaY < 0 ? 1.12 : 1 / 1.12), event.clientX, event.clientY);
}, { passive: false });

viewport.addEventListener("pointerdown", event => {
  dragMoved = false;
  if (event.button !== 0 || (mapMode === "political" && event.target.closest(".territory, .landmark-pin"))) return;
  dragging = true;
  startX = event.clientX;
  startY = event.clientY;
  startOffsetX = offsetX;
  startOffsetY = offsetY;
});
viewport.addEventListener("pointermove", event => {
  if (!dragging) return;
  const dx = event.clientX - startX, dy = event.clientY - startY;
  if (!dragMoved && Math.hypot(dx,dy) < 5) return;
  if (!dragMoved) {
    dragMoved = true;
    viewport.classList.add("dragging");
    if (viewport.setPointerCapture) viewport.setPointerCapture(event.pointerId);
  }
  offsetX = startOffsetX + dx;
  offsetY = startOffsetY + dy;
  renderTransform();
});
function stopDragging() {
  dragging = false;
  viewport.classList.remove("dragging");
}
viewport.addEventListener("pointerup", stopDragging);
viewport.addEventListener("pointercancel", stopDragging);
viewport.addEventListener("pointerleave", () => { if (dragging && !dragMoved) stopDragging(); });

function showTerritory(id) {
  const item = territoryData[id];
  if (!item) return;
  document.querySelectorAll(".territory").forEach(path => path.classList.toggle("selected", path.dataset.id === id));
  detailContent.innerHTML = `
    <p class="panel-kicker">${item.type.toUpperCase()} · ${item.status.toUpperCase()}</p>
    ${settlementHeraldry({name: item.capital})}<h2>${item.name}</h2>
    <p>${item.description}</p>
    <div class="panel-note">
      <strong>Capital</strong><p>${item.capital}</p>
      <strong>Ruler / Government</strong><p>${item.ruler}</p>
      <strong>Current record</strong><p>${item.notes}</p>
    </div>`;
}

document.querySelectorAll(".territory").forEach(path => {
  path.addEventListener("click", () => showTerritory(path.dataset.id));
  path.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      showTerritory(path.dataset.id);
    }
  });
  path.setAttribute("tabindex", "0");
  path.setAttribute("role", "button");
});

const additionalSettlementLore = {
  "Athmyr": "<p><em>The Village of the Northern Wood</em></p><div class=\"panel-note\"><strong>Ruler</strong><p>Lord Yidger Woodheart</p><strong>Population</strong><p>Not recorded</p><strong>Demographics</strong><p>Human 90% · Dwarf 1% · Half-Elven 5% · Halfling 4%</p><strong>Populace Traits</strong><p>Hardy, willful, dedicated, collaborative, respectful, biocentric (respectful of nature)</p></div><div class=\"panel-note\"><strong>Goods &amp; Services</strong><p>Armorer: No<br>Weaponsmith: No<br>Horse breeder: No<br>Dog breeder: Yes<br>Magic shop: No<br>Sages: 1<br>Library: No<br>Inn quality: Common</p></div>",
  "Atrical": "<p><em>The City of Scholars</em></p><div class=\"panel-note\"><strong>Ruler</strong><p>Council of Grand Mages</p><strong>Population</strong><p>11,594</p><strong>Demographics</strong><p>Not recorded</p><strong>Populace Traits</strong><p>Studious, intelligent, understanding, wise, curious</p></div><div class=\"panel-note\"><strong>Goods &amp; Services</strong><p>Armorer: No<br>Weaponsmith: No<br>Horse breeder: No<br>Dog breeder: No<br>Magic shop: Yes<br>Sages: 5<br>Library: Three grand libraries<br>Inn quality: Good</p></div>",
  "Aurilon": "<p><em>The Great City Between the Lakes</em></p><div class=\"panel-note\"><strong>Ruler</strong><p>Aydron Sablehart II</p><strong>Population</strong><p>26,500</p><strong>Demographics</strong><p>Human, elf, dwarf, gnome, halfling, half-orc; percentages not recorded</p><strong>Populace Traits</strong><p>Diverse, divisive, unique</p></div><div class=\"panel-note\"><strong>Goods &amp; Services</strong><p>Armorer: Yes<br>Horse breeder: Yes<br>Dog breeder: Yes<br>Magic shop: Yes<br>Library: Grand<br>Inn quality: Excellent</p></div>",
  "Deephaven": "<div class=\"panel-note\"><strong>Ruler</strong><p>Lord Calvus Seaglass</p><strong>Population</strong><p>Approximately 7,400; 700 enslaved people recorded</p><strong>Demographics</strong><p>Human 80% · Dwarf 12% · Gnome 5% · Halfling 3%</p><strong>Populace Traits</strong><p>Traditional, cunning, proud, indulgent, procedural</p></div><div class=\"panel-note\"><strong>Goods &amp; Services</strong><p>Armorer: Yes<br>Weaponsmith: Simple weapons; one master smith specializes in aquatic-themed weapons<br>Horse breeder: No<br>Dog breeder: No<br>Magic shop: Yes<br>Sages: 2<br>Library: Moderately sized<br>Inn quality: Average</p></div>",
  "Everlight": "<p><em>The Village of the Sun</em></p><div class=\"panel-note\"><strong>Ruler</strong><p>Goblin occupation; former ruler recorded as Undric Mour</p><strong>Population</strong><p>381 before occupation; 41% survived</p><strong>Demographics</strong><p>Before occupation: Human 95% · Dwarf 3% · Halfling 2%</p><strong>Populace Traits</strong><p>Before occupation: Kind, suspicious of the Anvil of the Stars, lawful</p></div><div class=\"panel-note\"><strong>Goods &amp; Services (before occupation; current availability unknown)</strong><p>Armorer: No<br>Weaponsmith: Yes, Gorend (dwarf)<br>Horse breeder: No<br>Dog breeder: No<br>Magic shop: No<br>Library: Private, Arc Mage<br>Inn quality: Good</p></div>",
  "Greylake": "<p><em>The Village of Mist</em></p><div class=\"panel-note\"><strong>Ruler</strong><p>Morn Hallowmend</p><strong>Population</strong><p>765</p><strong>Demographics</strong><p>Human 85% · Dwarf 5% · Half-Elven 1% · Halfling 9%</p><strong>Populace Traits</strong><p>Somber, glum, bleak, wary</p></div><div class=\"panel-note\"><strong>Goods &amp; Services</strong><p>Armorer: No<br>Weaponsmith: Yes<br>Horse breeder: No<br>Dog breeder: No<br>Magic shop: Yes<br>Sages: 1<br>Library: No<br>Inn quality: Poor</p></div>",
  "Paravel": "<p><em>The City of the Stars</em></p><div class=\"panel-note\"><strong>Ruler</strong><p>Sol Starstream</p><strong>Population</strong><p>16,324</p><strong>Demographics</strong><p>Human 65% · Dwarf 20% · Gnome 13% · Half-Elf 2%</p><strong>Populace Traits</strong><p>Not recorded</p></div><div class=\"panel-note\"><strong>Goods &amp; Services</strong><p>Armorer: Yes<br>Weaponsmith: Yes<br>Horse breeder: Yes<br>Dog breeder: Yes<br>Magic shop: Yes, gnome illusionist<br>Library: Great<br>Inn quality: Great</p></div>",
  "Whitegrove": "<p><em>The Village of Fallen Petals</em></p><div class=\"panel-note\"><strong>Ruler</strong><p>Not recorded</p><strong>Population</strong><p>Not recorded</p><strong>Demographics</strong><p>Human 85% · Dwarf 5% · Half-Elven 1% · Halfling 9%</p><strong>Populace Traits</strong><p>Not recorded</p></div><div class=\"panel-note\"><strong>Goods &amp; Services</strong><p>Armorer: Yes, Ilveth (elf)<br>Weaponsmith: No<br>Inn: The Slumbering Huntsman<br>Bathhouse: 2 sp per bath, 3 sp for laundry<br>Local specialty: Palepetal Mead</p></div>",
  "Wulden": "<p><em>The Guardian Village</em></p><div class=\"panel-note\"><strong>Ruler</strong><p>Lord Traglic Kyne</p><strong>Population</strong><p>960</p><strong>Demographics</strong><p>Human 55% · Dwarf 30% · Half-Orc 10% · Elf 4% · Halfling 1%</p><strong>Populace Traits</strong><p>Calm, feigned peace, sense of paranoia</p></div><div class=\"panel-note\"><strong>Goods &amp; Services</strong><p>Armorer: Yes<br>Weaponsmith: Yes<br>Horse breeder: Yes<br>Dog breeder: Yes<br>Magic shop: No<br>Sages: 1<br>Library: Personal for nobility<br>Inn quality: Moderate</p></div>"
};

const heraldryFiles = {"Aurilon":"Aurilon.png","Deephaven":"Deephaven.png","Garn's Hill":"Garn's Hill.png","Kul Morut":"Kul' Morut.png","Kul' Morut":"Kul' Morut.png","Paravel":"Paravel.png"};
function settlementHeraldry(place) {
  const file = heraldryFiles[place.name];
  return file ? '<img class="settlement-heraldry" style="float:right;width:92px;max-width:30%;height:auto;margin:0 0 12px 12px;object-fit:contain" src="assets/Heraldry/' + encodeURIComponent(file) + '" alt="Coat of arms">' : "";
}

function settlementLore(place) {
  return place.name === "Garn\u0027s Hill" ? "<div class=\"panel-note\"><strong>Ruler</strong><p>Lady Hilda Hillguard</p><strong>Population</strong><p>Approximately 3,790</p><strong>Demographics</strong><p>Human 80% · Dwarf 12% · Gnome 5% · Halfling 3%</p><strong>Populace Traits</strong><p>Stalwart, arrogant, tense</p></div><div class=\"panel-note\"><strong>Goods &amp; Services</strong><p>Armorers: Multiple<br>Weaponsmith: Yes<br>Horse breeder: Yes<br>Dog breeder: No<br>Magic shop: No<br>Sages: 1<br>Apothecary: Large, herbalist focus<br>Library: Small, public<br>Inn quality: Good</p></div>" : (additionalSettlementLore[place.name] || "");
}

function renderLandmarks() {
  const layer = document.getElementById("landmarkLayer");
  layer.innerHTML = "";
  landmarks.forEach(place => {
    const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    group.setAttribute("class", "landmark-pin");
    group.setAttribute("transform", `translate(${place.x} ${place.y}) scale(1)`);
    group.innerHTML = `<rect x="-15" y="-12" width="30" height="24" fill="transparent" stroke="none" pointer-events="all"></rect>`;
    group.setAttribute("aria-label", place.name);
    group.setAttribute("role", "button");
    group.addEventListener("click", () => {
      detailContent.innerHTML = `<p class="panel-kicker">${place.type || "LANDMARK"}</p>${settlementHeraldry(place)}<h2>${place.name}</h2><p>${place.type === "Capital City" ? "Capital of " + (Object.values(territoryData).find(t => t.capital === place.name)?.name || "its kingdom") + "." : "Entry awaiting public-facing description."}</p>${settlementLore(place)}`;
    });
    layer.appendChild(group);
  });
}
renderLandmarks();

const settlementList = document.getElementById("settlementList");
const indexNote = document.querySelector(".settlement-index .index-note");
if (indexNote) indexNote.textContent = `${settlements.length} mapped settlements. Select a name to locate it on the map.`;
settlements.forEach(name => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = name;
  const place = landmarks.find(p => p.name === name);
  button.title = place ? "Locate on map" : "Settlement position not yet confirmed on the map";
  button.addEventListener("click", () => {
    if (place) {
      scale = 2.5;
      offsetX = viewport.clientWidth / 2 - place.x / 938 * mapWorld.offsetWidth * scale;
      offsetY = viewport.clientHeight / 2 - place.y / 931 * mapWorld.offsetHeight * scale;
      renderTransform();
      detailContent.innerHTML = `<p class="panel-kicker">${place.type}</p>${settlementHeraldry(place)}<h2>${place.name}</h2><p>${place.type === "Capital City" ? "Capital of " + (Object.values(territoryData).find(t => t.capital === place.name)?.name || "its kingdom") + "." : "Settlement record awaiting further lore."}</p>${settlementLore(place)}`;
      return;
    }
    detailContent.innerHTML = `<p class="panel-kicker">SETTLEMENT REGISTER</p><h2>${name}</h2><p>This settlement is in the world register. Its map position and political affiliation have not yet been assigned in this draft.</p>`;
  });
  settlementList.appendChild(button);
});

renderTransform();

/* Geographic atlas — map positions are in the original 938 × 931 viewBox.
   Entries with no coordinates are deliberately retained as register-only records.
   Region and river markers identify a representative place, not full boundaries. */
const geographyData = [
  {"name":"The Anvil of the Stars","type":"Landform","x":441.9,"y":562.74,"description":"A towering, flat-topped mountain renowned as a site of mystical power. The ruins of an ancient temple crown its plateau.","location":"Near Everlight, within the Silent Wood.","geometry":[{"kind":"area","d":"M434.4 556.74 L438.57 555.91 L442.32 555.29 L445.24 560.05 L448.57 563.98 L452.74 567.91 L449.2 568.94 L444.4 569.57 L437.94 568.94 L432.31 567.7 Z","area":183.36535000002186}]},
  {"name":"Lake Mystrum","type":"Lake","x":375.62,"y":596.05,"description":"A deep, mysterious lake nestled against the Skybreak Wall. At night, luminous moss and fireflies lend the shore an otherworldly appearance.","location":"Southwest of Atrical, on the edge of the Silent Wood.","geometry":[{"kind":"area","d":"M372.07 591.5 L375.41 591.29 L378.33 592.32 L379.79 592.12 L381.45 595.01 L383.12 596.46 L382.29 600.18 L378.74 602.46 L375.62 602.67 L372.07 601.01 L369.78 599.15 L369.36 596.67 L370.61 594.18 Z","area":115.13770000002114}]},
  {"name":"Moongleam River","type":"River","x":406.88,"y":557.98,"description":"A river famed for its unusually bright reflection of moonlight. It flows from the Skybreak Wall through the Silent Wood, around the Anvil of the Stars and past Everlight.","location":"Between Atrical and Everlight.","geometry":[{"kind":"line","d":"M385.62 532.33 L391.25 533.57 L395.21 535.84 L395.63 539.77 L392.08 542.26 L390 547.01 L391.25 551.57 L393.96 554.88 L399.38 556.94 L404.38 557.15 L408.55 557.77 L413.97 560.88 L418.56 561.7 L420.64 564.81 L419.18 568.32 L420.02 573.08 L421.89 576.6 L423.98 579.29 L429.4 580.94 L434.19 581.98 L439.19 581.36 L444.61 580.32 L449.61 583.01 L453.99 583.43 L459.62 581.98 L464.62 582.19 L468.37 581.56 L472.13 583.63 L473.79 588.81 L477.34 591.08 L481.51 592.74 L486.09 592.74 L490.68 591.29 L493.8 594.18 L497.35 595.22 L503.18 597.5 L505.89 601.43 L506.52 606.81 L509.02 611.36 L510.9 615.49 L513.61 620.87 L514.44 627.29 L517.57 630.18 L522.99 631.63 L526.95 635.77 L529.24 638.25 L534.03 638.46 L539.87 637.22 L544.46 639.29 L549.04 638.05 L552.59 637.84 L557.17 640.73"}]},
  {"name":"Deadwater","type":"River","x":406.88,"y":569.57,"description":"An exceptionally slow-moving river, almost still in places. Fish and most other freshwater life are absent from its waters.","location":"South of Atrical; joins the Moongleam River.","geometry":[{"kind":"line","d":"M369.99 570.81 L375.62 569.77 L380.41 568.32 L385.83 569.57 L390.42 569.98 L396.04 569.57 L401.05 569.57 L406.05 569.57 L411.68 569.15 L417.72 569.36 L420.22 569.15"}]},
  {"name":"Silent Wood","type":"Forest","x":415.64,"y":537.5,"description":"A woodland at the foot of the Skybreak Wall, traversed by the Moongleam and Deadwater rivers.","location":"East of Atrical and around Lake Mystrum.","geometry":[{"kind":"area","d":"M403.97 500.88 L417.31 501.08 L423.56 501.29 L428.77 509.57 L437.94 515.36 L449.2 521.57 L458.79 529.22 L464.62 537.08 L469.42 543.08 L463.37 544.74 L455.87 544.12 L449.41 548.26 L441.28 548.67 L434.61 549.08 L428.77 552.39 L423.56 557.15 L419.39 561.5 L415.43 566.05 L411.68 571.22 L409.38 578.05 L399.38 583.43 L391.25 586.12 L385.41 587.77 L381.87 582.19 L383.54 574.74 L386.04 570.6 L385.62 563.15 L385.21 555.29 L385.21 548.05 L382.7 544.32 L386.04 536.05 L391.88 527.57 L395.42 519.29 L397.92 510.6 L401.05 502.53 Z","area":3822.6976499999873},{"kind":"area","d":"M380.83 593.98 L389.58 588.6 L399.59 587.98 L406.26 584.05 L416.47 582.81 L428.77 582.6 L436.27 586.74 L443.99 589.63 L451.28 589.43 L463.79 592.74 L473.38 593.15 L471.29 599.77 L464.21 604.12 L458.37 609.08 L448.78 609.91 L440.86 617.56 L431.9 620.46 L428.35 621.08 L425.64 616.32 L416.47 614.05 L406.47 613.01 L399.8 610.94 L390.21 610.74 L384.79 605.98 L381.87 602.05 Z","area":2183.1551999999647}]},
  {"name":"Skybreak Wall","type":"Mountain range","x":372.91,"y":523.02,"description":"A dramatic mountain range from which the Moongleam River and Deadwater descend.","location":"Major mountain ridge west of Atrical, extending east around the northern rim near Paravel and the Glimore Hills. The traced extent is approximate.","approximate":true,"geometry":[{"kind":"area","d":"M620.54 365.57 L641.38 361.23 L658.48 362.68 L675.36 355.44 L689.33 358.33 L704.96 371.16 L723.72 375.09 L733.31 375.92 L745.61 388.33 L759.15 394.54 L771.45 399.71 L781.67 392.05 L791.26 387.09 L802.3 385.23 L811.47 389.36 L819.81 396.4 L828.98 397.85 L841.28 397.02 L853.58 401.78 L863.17 407.57 L866.92 419.36 L865.04 429.71 L857.54 436.33 L851.91 431.78 L848.99 424.74 L835.65 419.78 L824.19 416.26 L813.77 412.95 L804.8 407.78 L791.05 407.16 L785 411.5 L772.91 418.95 L760.2 419.98 L749.77 412.54 L739.14 410.26 L727.26 405.5 L718.51 399.71 L707.04 393.09 L695.58 391.64 L685.16 386.68 L664.31 391.02 L651.6 386.88 L640.55 385.23 L627.21 387.92 L620.54 383.99 Z","area":6081.710599999948},{"kind":"area","d":"M400 455.16 L418.35 468.6 L427.94 484.74 L423.56 496.53 L412.3 501.08 L401.67 506.46 L395.42 518.67 L390.62 527.36 L383.75 537.29 L381.04 546.19 L377.49 557.98 L371.45 569.77 L367.07 582.39 L359.98 590.46 L357.48 598.94 L362.28 605.98 L371.45 614.46 L379.79 617.15 L390.42 613.63 L401.67 619.63 L411.68 630.39 L424.39 642.39 L411.47 642.39 L398.75 634.94 L389.17 626.67 L379.79 624.18 L371.24 625.22 L361.65 620.25 L353.31 611.56 L347.27 603.49 L348.31 591.5 L353.1 583.43 L357.07 576.39 L359.36 566.67 L361.86 557.98 L366.03 547.22 L370.82 537.5 L374.78 528.19 L376.87 519.29 L383.54 509.15 L388.54 499.84 L395.63 488.26 L399.59 477.09 L401.05 465.91 Z","area":3321.4898500000563},{"kind":"area","d":"M542.16 386.88 L563.01 377.57 L572.81 370.95 L586.56 365.57 L600.53 367.02 L615.95 363.92 L629.92 362.68 L642.43 363.92 L654.93 361.85 L667.23 362.26 L681.2 356.06 L693.7 358.75 L709.54 366.19 L731.85 373.43 L733.72 391.43 L719.76 393.3 L707.04 388.33 L694.75 387.09 L680.57 388.95 L667.02 388.33 L655.35 385.02 L642.84 384.19 L630.34 381.92 L620.54 381.3 L612.2 383.37 L604.07 387.09 L595.53 392.05 L589.69 398.67 L584.9 409.43 L578.22 423.09 L570.3 433.64 L559.67 442.74 L547.79 450.81 L540.29 443.16 L530.7 428.47 L528.2 415.85 L534.45 404.05 Z","area":6585.290000000037},{"kind":"area","d":"M375.62 419.98 L383.33 407.98 L393.96 400.95 L402.92 399.5 L408.34 400.95 L416.47 397.64 L429.6 392.88 L442.53 391.23 L453.99 391.64 L464.62 386.88 L476.09 385.85 L488.39 388.12 L501.93 393.3 L519.65 396.81 L520.9 410.05 L503.81 409.64 L491.3 409.85 L476.3 414.4 L464.62 418.95 L450.66 421.02 L438.98 425.78 L427.1 426.81 L415.01 426.4 L406.47 425.16 L397.09 422.47 L389.37 422.88 L383.12 426.6 L376.45 429.29 Z","area":3583.33974999997}]},
  {"name":"Kannon Foothills","type":"Hill range","x":485.05,"y":507.08,"description":"A broad expanse of foothills north of Misting Lake.","location":"Between the Silent Wood and the eastern forests.","geometry":[{"kind":"area","d":"M428.35 489.5 L445.24 488.05 L462.75 492.4 L477.34 494.88 L488.8 490.95 L505.27 489.29 L510.27 487.02 L515.27 496.12 L519.03 508.74 L523.82 516.81 L533.41 521.36 L530.07 536.05 L521.74 544.12 L509.44 543.5 L499.43 541.22 L488.59 536.26 L478.59 536.26 L467.12 541.84 L457.54 534.39 L448.99 525.29 L439.82 515.77 L431.06 511.22 L426.48 500.46 Z","area":4131.480450000032},{"kind":"area","d":"M551.34 506.67 L566.55 507.71 L579.06 513.29 L593.23 516.6 L604.07 519.5 L615.74 524.46 L624.29 532.74 L632.63 536.05 L641.38 542.46 L635.76 550.95 L637.42 556.74 L635.76 565.01 L638.47 574.53 L641.8 582.19 L647.43 588.39 L641.8 592.12 L630.96 587.77 L624.29 587.15 L615.74 586.12 L606.78 590.87 L599.69 595.22 L590.52 596.46 L586.35 592.32 L578.22 587.77 L568.84 585.5 L559.26 589.22 L551.34 593.98 Z","area":6203.807199999923}]},
  {"name":"Azren's Lake","type":"Lake","x":539.04,"y":508.95,"description":"A large lake framed by the Kannon Foothills.","location":"North of Garn’s Hill.","geometry":[{"kind":"area","d":"M514.23 478.12 L523.82 479.98 L529.45 484.12 L535.91 488.67 L544.04 493.02 L549.67 493.64 L557.38 490.74 L563.43 492.81 L566.97 497.36 L565.72 505.84 L561.76 512.05 L559.88 519.7 L565.72 527.98 L568.43 535.84 L566.14 543.08 L560.3 545.57 L553.84 543.29 L547.79 548.46 L541.33 548.26 L535.08 543.08 L528.62 541.43 L530.49 534.81 L530.7 526.95 L527.36 521.36 L524.45 514.95 L517.36 511.84 L512.36 503.36 L510.9 497.36 L509.23 491.15 L509.86 484.53 Z","area":2524.2859499999613}]},
  {"name":"Swalden Lake","type":"Lake","x":426.89,"y":483.91,"description":"A lake below the mountains at the edge of Murkmere Swamp.","location":"North of the Silent Wood.","geometry":[{"kind":"area","d":"M412.3 472.33 L416.47 471.29 L420.43 473.78 L424.39 476.05 L428.98 477.71 L435.86 476.88 L440.65 479.57 L443.15 484.74 L441.49 489.29 L437.52 492.81 L430.23 494.05 L423.98 493.02 L418.35 490.33 L415.01 484.33 L412.3 479.36 Z","area":453.12049999999}]},
  {"name":"Gilded Plain","type":"Plain","x":683.49,"y":731.35,"description":"Open grassland south of Everlight and Garn’s Hill, extending toward Luminar.","location":"Central and southeastern Erithael.","geometry":[{"kind":"area","d":"M419.81 612.6 L430.65 608.05 L444.61 602.05 L457.95 603.49 L469.63 601.01 L475.67 597.91 L484.84 598.32 L492.35 605.77 L499.43 609.7 L507.35 618.8 L510.27 625.43 L516.94 632.25 L529.66 639.91 L532.78 642.39 L427.52 642.39 L422.1 634.74 L419.81 624.8 Z","area":3486.8152999999875},{"kind":"area","d":"M657.02 710.46 L667.02 708.59 L673.69 707.35 L685.16 706.53 L691.41 702.59 L697.66 701.56 L701.42 704.87 L706.63 712.73 L709.13 721.42 L710.38 730.11 L707.67 739.63 L702.67 748.73 L696.41 752.87 L692.66 759.28 L683.91 762.59 L677.86 755.77 L672.86 750.8 L663.9 751.01 L657.02 746.87 Z","area":2391.8376000001153},{"kind":"area","d":"M625.54 707.97 L630.96 712.11 L640.13 709.22 L647.64 706.53 L655.35 708.59 L663.27 705.49 L671.4 704.66 L678.7 709.63 L684.74 705.7 L694.33 708.8 L699.12 715.42 L699.12 724.32 L702.25 734.25 L700.79 744.18 L696.62 752.66 L692.66 756.8 L688.7 761.14 L682.66 756.8 L677.44 752.04 L671.19 750.8 L666.4 747.08 L661.6 742.52 L656.18 738.59 L648.89 736.32 L643.88 733.63 L639.72 727.01 L634.71 723.49 L628.46 717.7 L625.54 717.08 Z","area":2536.4053499999864}]},
  {"name":"Misting Lake","type":"Lake","x":663.9,"y":613.01,"description":"A U-shaped lake whose waters produce a dense, cool mist after sunset. A peninsula reaches into the lake from the north.","location":"Beside Greylake, south of the Kannon Foothills.","geometry":[{"kind":"area","d":"M646.39 593.56 L650.56 592.53 L654.72 596.67 L658.06 603.08 L662.44 606.6 L664.94 609.7 L668.9 607.01 L670.98 601.43 L672.02 596.25 L677.86 593.98 L682.45 596.05 L684.53 601.43 L683.91 608.87 L681.61 615.08 L677.24 617.56 L670.77 619.63 L664.94 620.46 L658.06 619.84 L652.22 618.18 L647.43 615.49 L644.72 610.74 L641.8 604.94 L642.22 598.74 Z","area":766.915100000042}]},
  {"name":"Winedark Lake","type":"Lake","x":618.04,"y":612.6,"description":"A small lake west of Greylake, fed by the Red Rapids.","location":"West of Misting Lake.","geometry":[{"kind":"area","d":"M616.16 603.91 L619.08 603.91 L622.83 607.01 L624.71 611.77 L624.08 616.12 L621.16 619.22 L617.2 618.6 L613.04 616.53 L610.33 613.43 L610.12 609.29 L613.04 606.6 Z","area":162.17674999998417}]},
  {"name":"Asri'dan Forest","type":"Forest","x":726.01,"y":530.26,"description":"A vast eastern woodland crossed by rivers that feed several lakes.","location":"East of the Kannon Foothills, surrounding Caranath.","geometry":[{"kind":"area","d":"M683.49 453.5 L706 454.33 L722.26 446.05 L741.44 447.71 L759.15 447.09 L774.58 455.57 L786.88 463.64 L798.13 469.64 L812.72 457.43 L823.36 461.36 L834.4 455.78 L843.16 465.29 L847.12 474.4 L843.78 485.98 L847.12 495.29 L843.16 504.4 L846.7 513.91 L847.95 525.08 L850.04 535.22 L848.58 545.98 L843.99 555.91 L835.45 560.67 L828.78 563.15 L826.27 574.74 L821.69 582.6 L825.44 593.15 L821.69 600.18 L813.77 608.05 L807.31 617.56 L801.47 627.91 L775.62 629.56 L745.61 629.56 L725.8 628.94 L709.13 623.56 L703.71 613.22 L693.91 605.98 L683.07 595.22 L675.15 584.05 L669.11 573.5 L666.4 560.46 L668.48 547.01 L671.4 537.7 L679.53 523.22 L685.78 512.67 L685.99 502.74 L680.36 493.22 L678.7 482.67 L684.32 471.91 L682.45 460.74 Z","area":26727.768350000173},{"kind":"area","d":"M656.6 569.36 L668.27 564.39 L674.11 563.57 L679.74 561.08 L686.82 561.08 L695.58 565.84 L706.63 572.25 L712.05 576.81 L716.01 584.25 L718.3 590.05 L716.22 598.32 L714.34 609.7 L719.55 618.8 L723.3 625.43 L725.8 631.84 L725.39 638.87 L718.72 645.29 L711.42 646.53 L704.13 650.87 L696 654.39 L687.03 658.94 L681.2 666.8 L677.03 675.7 L664.31 677.35 L657.85 677.35 L662.44 670.32 L663.06 661.84 L667.23 656.87 L666.61 648.39 L672.65 643.01 L674.73 633.7 L683.91 625.01 L687.66 619.63 L687.87 610.94 L685.57 602.25 L682.24 591.08 L669.73 586.12 L660.35 577.63 Z","area":4101.311250000028}]},
  {"name":"Lake of Silver Souls","type":"Lake","x":771.87,"y":574.32,"description":"A prominent lake in the eastern woodland.","location":"At Caranath, within Asri’dan Forest.","geometry":[{"kind":"area","d":"M795.22 539.15 L801.26 539.77 L804.6 543.29 L805.64 547.84 L803.76 554.88 L798.97 561.91 L793.55 567.08 L790.84 574.94 L788.75 581.36 L783.54 587.36 L777.91 591.08 L771.66 592.53 L766.66 589.01 L762.07 584.46 L757.07 581.98 L745.61 581.98 L739.35 581.77 L735.6 579.29 L732.68 575.15 L733.93 572.67 L737.48 570.39 L741.02 562.74 L745.19 554.88 L750.19 554.67 L755.82 553.63 L757.7 558.19 L758.32 564.19 L760.82 565.84 L769.58 566.05 L770.83 559.63 L774.37 554.05 L780.42 549.08 L787.71 543.91 Z","area":1888.5621500000998}]},
  {"name":"Othrin River","type":"River","x":698.29,"y":634.32,"description":"A major river flowing through the eastern woodlands and southern plains.","location":"South of the Lake of Silver Souls.","geometry":[{"kind":"line","d":"M657.02 455.36 L659.94 460.95 L664.52 466.74 L670.98 470.26 L676.19 476.67 L681.61 483.71 L681.82 487.64 L676.61 494.05 L673.48 500.26 L671.61 506.46 L667.02 512.46 L665.56 517.43 L669.11 523.84 L671.61 528.6 L672.65 534.39 L675.15 540.39 L680.15 546.39 L684.11 551.77 L688.91 557.36 L693.08 563.36 L694.33 568.32 L697.04 570.39 L700.79 569.36 L705.17 572.25 L706.84 576.19 L704.13 579.5 L703.92 584.87 L707.04 589.43 L710.38 592.94 L712.05 598.94 L714.76 604.94 L713.09 610.32 L714.76 615.49 L711.84 621.08 L708.71 625.22 L706.63 629.56"},{"kind":"line","d":"M712.46 595.84 L716.01 601.22 L715.38 605.98 L713.51 611.36 L715.8 615.7 L714.34 620.05 L710.8 623.36 L706.84 627.49 L702.04 630.39 L698.71 634.53 L694.33 636.8 L688.08 638.46 L682.86 641.77 L678.28 646.32 L674.94 647.36 L669.32 647.98 L664.31 650.87 L662.23 656.04 L658.89 660.39 L658.06 664.94 L655.56 669.08 L653.06 672.39 L650.97 677.35"},{"kind":"line","d":"M635.34 384.81 L630.96 388.12 L630.34 392.47 L631.59 395.36 L630.96 398.88 L634.5 401.36 L639.09 403.23 L641.59 406.74 L642.01 412.33 L645.14 418.54 L648.47 423.09 L649.1 427.23 L647.01 431.16 L647.64 436.54 L649.51 440.88 L652.01 445.64 L652.85 450.81 L653.89 455.57 L654.52 459.91 L655.56 464.26 L659.94 468.19 L664.1 468.6 L668.69 469.84 L673.9 473.78 L678.9 478.12 L680.78 483.91 L677.24 489.5 L674.11 495.09 L676.4 499.84 L671.82 504.6 L667.86 508.33 L664.73 513.5 L663.9 518.88"},{"kind":"line","d":"M627.21 716.66 L627 722.87 L631.17 727.84 L637.21 731.77 L644.3 735.49 L650.14 740.04 L656.81 743.56 L662.64 746.87 L666.61 749.77 L672.02 751.63 L681.4 750.59"},{"kind":"line","d":"M658.89 740.46 L662.23 744.8 L667.65 747.49 L673.28 747.49 L679.53 748.94 L684.11 751.21 L686.62 756.39 L689.33 759.9 L693.91 763.63 L698.5 766.11 L700.37 770.45 L699.54 772.94 L703.5 776.45 L709.75 778.32 L710.17 782.25 L707.25 785.97 L703.71 790.52 L705.58 793.83 L704.54 797.35 L701 799.42 L695.79 802.32 L703.29 803.14 L704.33 806.45 L700.16 809.35 L694.12 812.45 L696.41 815.56 L699.96 817 L700.58 820.11 L694.95 823.21 L694.33 825.49 L700.16 826.52 L704.54 830.66 L709.96 832.11 L714.76 835.21 L717.88 839.35 L713.71 842.04 L711.84 845.97 L713.92 849.9 L711.21 853.83 L711.63 857.14 L714.76 860.04 L718.92 861.69 L721.63 864.17"},{"kind":"line","d":"M625.54 716.04 L630.34 719.35 L631.17 725.15 L634.92 730.52 L638.67 734.25 L644.09 736.94 L648.47 738.39 L655.14 740.25 L660.77 743.97 L664.73 748.32 L669.52 750.18 L675.36 750.39 L679.32 753.7 L681.61 756.59 L684.74 759.28 L689.95 761.35 L695.58 765.7 L698.71 771.07 L698.08 775.42 L703.5 779.56 L708.09 783.28 L704.54 787.21 L701.62 791.97 L704.54 796.73 L700.37 801.07 L696.41 806.25 L698.08 810.8 L703.08 816.18 L700.16 821.35 L703.5 825.69 L710.38 830.45 L714.55 835.62 L713.3 841.62"}]},
  {"name":"Mithril River","type":"River","x":724.76,"y":585.08,"description":"A river flowing from the Lake of Silver Souls toward the Othrin River.","location":"In Asri’dan Forest.","geometry":[{"kind":"line","d":"M735.81 579.29 L730.81 583.22 L727.89 585.7 L724.55 590.05 L723.09 593.98 L721.01 598.12 L715.38 601.63 L713.09 604.94"}]},
  {"name":"The Tribute","type":"River","x":584.06,"y":549.7,"description":"A winding river descending through the Kannon Foothills.","location":"North of Garn’s Hill.","geometry":[{"kind":"line","d":"M615.54 514.12 L610.12 519.5 L606.36 522.81 L603.03 524.88 L596.36 523.64 L591.15 529.43 L588.23 533.77 L583.85 535.64 L581.14 539.57 L581.56 543.5 L579.48 547.84 L583.02 551.15 L582.6 555.91 L578.22 560.46 L573.22 564.6 L569.26 569.15 L564.88 575.98 L557.59 582.39 L554.05 587.56 L551.34 588.81"},{"kind":"line","d":"M535.7 637.22 L541.96 640.32 L549.88 640.32 L555.09 639.91 L560.72 642.8 L565.72 644.05 L571.97 647.98 L578.02 652.73 L582.6 656.25 L586.98 659.98 L592.19 663.49 L593.86 668.46 L593.86 674.87 L596.98 681.49 L600.11 685.84 L602.82 688.94 L608.87 693.08 L612.2 699.7 L614.49 706.32 L617.83 710.66 L622 713.77 L627.21 716.66"}]},
  {"name":"Trenchdepth Lake","type":"Lake","x":784.17,"y":656.04,"description":"An elongated lake in southeastern Asri’dan Forest.","location":"Northwest of Deephaven.","geometry":[{"kind":"area","d":"M786.46 639.49 L791.88 634.53 L796.05 636.18 L801.47 639.7 L802.72 643.84 L800.64 649.22 L797.3 654.18 L793.55 658.53 L789.8 663.49 L787.09 668.04 L783.13 670.32 L778.54 671.35 L774.16 669.29 L770.83 665.56 L769.16 660.8 L769.58 655.84 L772.7 650.87 L777.29 647.36 L783.54 644.87 Z","area":691.2691500000365},{"kind":"area","d":"M795.22 636.39 L800.01 637.84 L803.97 642.18 L803.76 646.73 L802.09 652.11 L798.76 657.08 L797.3 662.25 L793.34 667.63 L788.96 672.39 L783.13 673.01 L778.54 670.94 L775.83 667.84 L773.12 663.29 L771.45 657.29 L771.87 652.73 L777.5 649.01 L783.33 646.73 L788.96 642.6 Z","area":721.6965000000782}]},
  {"name":"Sungleam Lake","type":"Lake","x":628.67,"y":405.71,"description":"A lake directly south of Paravel.","location":"Crestara Kingdom.","geometry":[{"kind":"area","d":"M625.75 398.88 L630.34 399.09 L633.05 401.99 L634.5 404.88 L634.5 408.81 L631.59 411.3 L626.79 412.33 L622.21 410.26 L619.91 406.33 L621.16 402.4 Z","area":146.60250000000815}]},
  {"name":"Stonespire Lake & the Spire of the Star","type":"Landform","x":622,"y":455.98,"description":"A tall natural rock spire in Stonespire Lake, containing a series of natural caverns.","location":"Stonespire Lake, southwest of Athmyr. The lake is mapped; the precise spire position within it is approximate.","approximate":true,"geometry":[{"kind":"area","d":"M617.41 445.64 L620.12 445.02 L622.21 448.74 L627.21 450.19 L631.59 450.19 L635.76 451.85 L634.3 456.4 L632.21 461.16 L626.79 465.29 L621.37 467.78 L616.37 467.16 L614.08 462.19 L611.37 459.09 L608.66 454.74 L608.66 451.22 L613.45 449.78 Z","area":377.64100000003236}]},
  {"name":"Dragon's Ichor","type":"River","x":526.74,"y":448.95,"description":"A river winding along the eastern side of Murkmere Swamp.","location":"East of Velonar, draining into Azren’s Lake.","geometry":[{"kind":"line","d":"M512.56 411.71 L512.15 414.19 L509.02 415.64 L505.89 416.88 L502.77 419.16 L501.31 422.67 L498.39 425.78 L499.22 430.33 L503.81 434.05 L509.23 434.67 L514.65 437.36 L519.86 438.81 L522.57 442.74 L524.65 447.09 L526.95 451.64 L528.62 455.98 L527.99 462.19 L524.03 466.53 L519.86 468.81 L517.57 472.53 L519.44 477.29"}]},
  {"name":"Murkmere Swamp","type":"Wetland","x":457.74,"y":456.19,"description":"An expansive wetland south of the Velonar mountain pass.","location":"Between Velonar, Kannon Foothills and the Silent Wood.","geometry":[{"kind":"area","d":"M410.01 431.57 L427.1 430.74 L438.36 432.81 L449.2 430.95 L461.5 429.71 L473.17 431.98 L485.47 434.26 L497.97 438.81 L507.35 441.5 L513.61 445.85 L520.9 452.26 L520.9 488.67 L513.61 486.4 L505.27 489.29 L495.06 492.4 L487.76 488.26 L478.38 488.05 L471.5 484.74 L463.37 483.09 L455.87 478.33 L449.41 473.98 L441.9 471.71 L434.4 468.6 L426.89 465.29 L421.68 459.91 L414.6 453.91 L410.22 444.6 Z","area":4846.730950000012}]},
  {"name":"Aelun's Lake","type":"Lake","x":331.01,"y":450.6,"description":"A lake on the western side of the mountain pass.","location":"Southwest of Velonar.","geometry":[{"kind":"area","d":"M308.91 455.57 L313.92 449.78 L319.55 443.16 L325.8 438.81 L332.47 434.67 L339.35 432.81 L343.93 434.26 L347.06 437.57 L351.85 443.16 L351.02 448.95 L346.64 453.09 L342.06 457.02 L338.1 458.26 L333.93 459.29 L330.59 462.81 L326.22 467.78 L320.8 470.05 L316 469.02 L312.04 465.09 L309.33 461.16 Z","area":926.6208999999799}]},
  {"name":"Blasphemous Basin","type":"Lake","x":250.13,"y":413.36,"description":"A basin within the western desert.","location":"Northwest of Velonar.","geometry":[{"kind":"area","d":"M245.34 375.71 L250.13 374.47 L255.34 376.33 L260.76 381.3 L263.06 387.71 L265.14 395.78 L265.56 403.23 L270.14 407.57 L274.52 412.12 L272.23 417.29 L267.85 419.78 L259.72 419.78 L250.97 421.02 L242.84 420.81 L236.38 419.78 L230.33 419.98 L224.7 418.54 L219.91 415.23 L216.78 411.3 L215.74 406.12 L217.2 400.54 L220.95 397.64 L226.16 396.4 L231.37 398.47 L236.79 401.36 L243.25 403.02 L249.51 408.19 L254.93 409.64 L257.64 407.36 L256.39 402.61 L252.43 395.99 L249.92 392.47 L246.17 387.3 L243.25 382.54 L243.25 378.4 Z","area":1325.228499999983}]},
  {"name":"Valley of Time","type":"Valley","x":480.67,"y":231.51,"description":"A long valley enclosed by mountain ridges.","location":"Northern Erithael.","geometry":[{"kind":"area","d":"M459.2 191.17 L468.17 188.89 L476.92 197.58 L486.72 204.61 L494.43 212.47 L503.6 222.41 L509.86 231.92 L520.07 244.54 L529.66 253.85 L537.79 263.16 L545.29 273.92 L550.5 279.92 L547.79 289.44 L526.32 289.44 L520.9 282.61 L508.6 277.02 L497.35 272.06 L490.26 262.96 L483.17 255.09 L477.34 248.47 L471.29 236.68 L466.71 226.54 L460.25 218.89 L454.41 213.72 L448.78 206.68 Z","area":3837.780649999986}]},
  {"name":"Tripwater Marsh","type":"Wetland","x":433.77,"y":262.96,"description":"A marsh at the foot of the mountains.","location":"Southwest of the Valley of Time.","geometry":[{"kind":"area","d":"M399.17 244.54 L410.43 236.27 L421.89 234.2 L433.56 235.44 L442.53 240.4 L450.66 246.82 L458.58 246.2 L464.83 248.27 L465.87 255.51 L460.66 263.78 L467.96 270.82 L477.75 275.37 L488.18 279.09 L501.31 282.2 L510.48 285.71 L516.32 289.44 L399.17 289.44 Z","area":3758.735250000027}]},
  {"name":"Palepetal Lake","type":"Lake","x":535.7,"y":691.63,"description":"A shallow lake whose surface is covered with white flower petals in spring. Its deepest point is about five feet.","location":"North of the Damp Wood, beside Whitegrove on the current map.","geometry":[{"kind":"area","d":"M519.03 690.39 L522.57 686.25 L528.62 683.97 L536.12 682.73 L540.91 678.6 L544.87 673.42 L549.88 673.42 L553.63 676.94 L556.96 681.49 L555.92 685.42 L553 689.77 L548 696.59 L543.62 701.97 L539.04 705.28 L533.62 705.9 L527.99 704.04 L521.74 700.32 L518.82 694.94 Z","area":731.8199499999755}]},
  {"name":"Damp Wood","type":"Forest","x":522.78,"y":728.87,"description":"A woodland south of Palepetal Lake.","location":"Southwest of Whitegrove.","geometry":[{"kind":"area","d":"M491.51 698.25 L497.35 697.63 L504.85 702.18 L510.9 704.04 L516.11 707.77 L521.74 710.04 L528.62 708.18 L536.54 707.97 L546.75 710.66 L555.92 712.53 L564.68 719.77 L572.81 727.63 L582.19 732.18 L588.02 739.63 L593.44 746.87 L595.32 754.32 L596.78 761.56 L587.19 767.56 L578.85 773.76 L569.05 773.35 L561.55 769.83 L553.21 762.8 L546.33 759.49 L538.2 752.87 L530.07 751.01 L522.99 748.94 L516.11 745.42 L508.81 742.73 L502.56 737.35 L497.56 730.11 L492.97 722.87 L488.39 714.18 L488.8 706.73 Z","area":4280.275199999975}]},
  {"name":"Red-Eye Lake","type":"Lake","x":621.16,"y":765.28,"description":"A lake adjacent to the wetlands around Derithel.","location":"Southeastern Erithael.","geometry":[{"kind":"area","d":"M620.12 750.8 L625.33 752.66 L630.75 758.04 L634.3 762.59 L636.8 767.97 L634.3 772.11 L631.8 775.63 L625.96 777.7 L617.83 778.32 L610.53 776.25 L606.78 771.28 L606.16 765.9 L609.49 760.11 L614.49 755.97 Z","area":577.6521999999823}]},
  {"name":"Fengaze Bog","type":"Wetland","x":627.83,"y":793.63,"description":"A bog stretching south of Derithel.","location":"Between Red-Eye Lake and the southern mountains.","geometry":[{"kind":"area","d":"M594.48 785.97 L603.03 778.52 L610.33 777.9 L618.04 778.73 L628.88 779.97 L637.21 781.42 L647.64 784.11 L655.35 787.83 L664.1 787.01 L670.98 791.97 L673.48 798.18 L666.61 804.38 L659.94 807.69 L649.93 808.52 L642.63 809.56 L635.55 807.69 L627.83 803.97 L621.16 800.87 L613.66 798.59 L606.36 795.69 L599.28 791.56 Z","area":1541.7669999999925}]},
  {"name":"Cragspire Hills","type":"Hill range","x":431.27,"y":797.35,"description":"A hill range on the eastern side of Kul Morut.","location":"North of Aurilon.","geometry":[{"kind":"area","d":"M384.79 766.11 L395.63 767.76 L405.01 771.9 L413.55 774.8 L419.18 781.21 L425.85 788.04 L435.65 794.25 L446.28 796.73 L452.53 801.49 L447.95 809.76 L440.44 810.8 L431.69 808.52 L424.39 805.63 L417.1 804.38 L410.22 801.49 L401.88 800.25 L394.79 794.04 L388.96 788.66 L385 780.18 Z","area":1400.7411500000162}]},
  {"name":"Marblemere","type":"Lake","x":389.79,"y":753.28,"description":"A lake at the foot of the mountains.","location":"North of Kul Morut.","geometry":[{"kind":"area","d":"M384.79 741.7 L391.46 738.8 L396.25 736.11 L400.63 738.18 L403.55 742.94 L404.38 748.73 L405.63 755.14 L403.13 760.11 L398.55 764.04 L392.5 765.49 L386.46 763.63 L382.7 760.32 L376.45 758.25 L372.91 754.94 L372.91 751.83 L375.83 747.7 L380.2 745.63 Z","area":632.4089499998954}]},
  {"name":"Emerald Shroud","type":"Forest","x":433.15,"y":854.66,"description":"A forest surrounding the lakes of Aurilon.","location":"In the Eldrithar Kingdom.","geometry":[{"kind":"area","d":"M352.69 841.42 L362.48 832.52 L372.91 828.59 L381.45 831.49 L387.92 829 L391.25 822.59 L397.71 821.14 L403.34 821.35 L410.01 824.66 L414.18 831.69 L420.43 829.21 L427.73 835.62 L434.61 837.69 L442.74 843.28 L450.87 853 L453.58 862.52 L449.82 873.9 L442.94 882.59 L437.11 891.28 L348.52 891.28 L345.39 881.35 L347.69 871.83 L351.23 861.07 Z","area":5865.361049999949}]},
  {"name":"Aurel's Crown","type":"Lake","x":394.59,"y":844.31,"description":"The northern lake of Aurilon.","location":"North of the city.","geometry":[{"kind":"area","d":"M392.08 831.28 L397.3 831.49 L399.38 835.42 L398.13 838.73 L400.21 841.42 L402.51 845.35 L401.88 848.45 L398.96 851.76 L397.5 854.86 L391.88 856.11 L387.29 854.86 L385.41 850.31 L386.46 846.18 L388.12 841.62 L388.75 838.11 L388.75 834.38 Z","area":290.86389999996754}]},
  {"name":"Aurel's Veil","type":"Lake","x":401.26,"y":868.31,"description":"The southern lake of Aurilon.","location":"South of the city.","geometry":[{"kind":"area","d":"M396.67 858.59 L401.46 858.18 L405.84 859.42 L410.22 861.07 L413.55 865 L413.97 868.31 L408.97 872.45 L403.76 874.73 L398.34 875.14 L394.59 873.48 L391.25 871.21 L389.79 868.11 L391.46 864.59 Z","area":292.7786999999953}]},
  {"name":"Aurel's Thread","type":"River","x":399.38,"y":818.25,"description":"A river running from the vicinity of Kul Morut into Aurel’s Crown.","location":"North of Aurilon.","geometry":[{"kind":"line","d":"M412.51 802.73 L410.64 805.63 L407.51 808.31 L403.97 810.8 L403.55 814.52 L400.84 817.42 L399.8 820.73 L397.5 823.62 L397.92 827.14 L396.46 831.28"}]},
  {"name":"Sungleam Steppe","type":"Plain","x":465.66,"y":834.8,"description":"An open expanse east of Aurilon and south of the Cragspire Hills.","location":"Southern Erithael.","geometry":[{"kind":"area","d":"M451.07 813.9 L458.79 818.45 L466.08 823.83 L476.3 829 L488.59 829.83 L496.93 835.42 L496.93 854.86 L489.84 859.83 L484.01 867.9 L481.72 876.8 L475.46 883.42 L470.46 888.79 L464.41 891.07 L447.95 891.07 L451.07 882.59 L455.24 872.66 L457.33 862.52 L455.66 853.62 L451.91 844.73 L448.16 839.97 L444.2 832.73 L443.99 824.04 Z","area":2457.073000000062}]},
  {"name":"Sparsewood Thicket","type":"Forest","x":356.86,"y":802.94,"description":"A lightly wooded area east of Twinbridge.","location":"West of Kul Morut.","geometry":[{"kind":"area","d":"M330.59 791.56 L336.64 789.49 L345.81 791.76 L352.69 793.21 L361.65 791.56 L367.9 789.69 L376.45 793.01 L381.45 799 L385 806.25 L382.91 813.9 L379.16 820.52 L371.86 827.35 L363.53 832.11 L354.77 832.93 L345.6 828.38 L337.68 823.62 L331.22 816.18 L328.51 807.69 L327.67 799 Z","area":1863.795850000024}]},
  {"name":"Dalian Range","type":"Hill range","x":792.51,"y":779.35,"description":"A broad range of green hills surrounding the mountains of Thurnmyr’s Spine.","location":"East of Wulden.","geometry":[{"kind":"area","d":"M716.22 664.11 L726.43 660.18 L736.23 657.08 L747.69 653.56 L757.9 652.32 L766.45 654.39 L772.08 656.87 L773.12 665.35 L778.54 673.42 L786.67 675.49 L795.01 673.84 L803.97 669.7 L812.93 670.53 L819.6 676.11 L825.02 680.46 L828.78 687.28 L835.24 694.73 L843.78 699.08 L849.2 704.66 L851.91 711.7 L854.83 716.87 L852.75 726.59 L850.04 733.01 L849.41 741.9 L852.95 750.18 L857.33 760.11 L862.33 767.97 L868.59 776.04 L868.59 786.38 L862.33 796.52 L707.88 796.52 L707.25 785.14 L711 780.38 L704.54 770.04 L699.54 762.18 L697.04 754.73 L704.13 749.77 L709.96 738.18 L713.51 728.87 L711 718.32 L709.54 710.66 L701.21 702.59 L699.54 692.87 L706.21 685.01 L710.17 674.87 Z","area":18833.16620000018},{"kind":"area","d":"M706.84 755.97 L714.34 752.87 L721.84 751.21 L732.06 749.56 L741.44 747.9 L750.19 744.8 L761.66 743.97 L773.95 743.56 L784.17 746.87 L794.38 747.7 L805.22 748.11 L815.43 751.42 L823.36 756.59 L832.11 762.18 L841.91 763.42 L847.54 768.8 L844.62 778.73 L840.24 786.59 L837.32 794.87 L839.82 802.94 L842.32 810.18 L845.03 816.18 L848.58 823.83 L849.62 831.69 L846.08 838.73 L840.86 836.66 L838.16 835.42 L831.9 835 L827.52 839.56 L821.06 844.93 L816.06 850.93 L811.27 854.66 L804.8 856.73 L800.64 855.49 L794.59 853.21 L788.13 853 L781.67 854.66 L775.41 853 L769.37 849.28 L765.2 845.14 L761.24 844.31 L752.28 842.66 L746.44 842.04 L738.94 834.8 L730.39 834.8 L722.26 838.52 L713.71 842.24 L706.84 843.69 L697.87 844.93 L692.04 841.62 L688.08 835 L687.03 828.38 L689.53 821.35 L694.54 812.04 L696.62 803.97 L700.58 794.87 L703.92 783.9 L709.34 774.8 L706.84 766.32 Z","area":13720.859700000263}]},
  {"name":"Thurnmyr's Spine","type":"Mountain range","x":811.27,"y":718.32,"description":"A steep mountain ridge rising amid the Dalian Range.","location":"East of Weeping Lake.","geometry":[{"kind":"area","d":"M772.91 696.18 L777.08 689.15 L782.08 692.66 L787.09 695.35 L791.05 695.77 L795.42 700.32 L801.47 700.73 L807.31 701.15 L812.72 706.53 L818.98 709.22 L823.98 713.56 L829.82 715.84 L837.32 721.84 L841.07 727.63 L848.16 734.66 L853.79 743.35 L852.95 749.77 L853.16 753.28 L846.7 753.7 L840.66 751.63 L832.74 750.8 L827.11 745.21 L821.06 739.01 L815.23 735.49 L809.39 731.35 L802.51 727.21 L796.05 721.01 L790.42 717.49 L785.21 712.11 L778.96 707.56 L773.12 703.22 Z","area":1906.7092000000994}]},
  {"name":"Weeping Lake","type":"Lake","x":763.74,"y":703.63,"description":"A lake beside the northwestern end of Thurnmyr’s Spine.","location":"East of Wulden.","geometry":[{"kind":"area","d":"M764.99 694.73 L769.37 694.73 L771.66 698.25 L773.54 702.39 L769.99 706.53 L764.78 709.01 L760.82 711.28 L756.44 710.25 L754.57 707.56 L754.78 702.59 L757.49 698.66 L760.61 696.59 Z","area":214.4705500000855}]},
  {"name":"Basin of Giants","type":"Lake","x":738.31,"y":790.52,"description":"A large inland lake in the Dalian Range.","location":"South of Weeping Lake.","geometry":[{"kind":"area","d":"M729.14 761.97 L735.18 763.63 L741.02 765.7 L745.61 769.01 L748.73 774.39 L749.77 778.73 L752.69 783.7 L756.44 788.66 L760.82 795.9 L763.12 801.28 L764.78 806.87 L762.7 810.8 L759.15 813.07 L754.36 815.97 L748.73 817.42 L742.48 816.8 L736.43 815.14 L730.6 815.14 L726.22 813.07 L722.47 809.35 L720.59 803.97 L719.55 798.38 L719.55 792.18 L720.59 787.42 L721.43 779.76 L721.22 772.32 L723.72 767.14 Z","area":1751.3476500000688}]},
  {"name":"Brackenloch","type":"Lake","x":213.24,"y":586.53,"description":"A large western lake with Ront on its eastern shore.","location":"West of the Skybreak Wall.","geometry":[{"kind":"area","d":"M202.4 555.08 L206.36 555.91 L209.7 557.57 L210.11 561.5 L212.4 565.22 L218.45 566.46 L223.87 567.91 L228.25 570.6 L231.58 575.36 L232.21 580.53 L231.16 586.53 L229.5 592.32 L229.29 599.15 L227.41 604.12 L223.87 609.08 L220.33 610.74 L213.24 609.7 L206.57 607.63 L201.57 604.53 L198.02 599.15 L195.1 592.94 L194.9 586.74 L195.73 580.32 L199.9 574.53 L203.44 569.36 L203.65 563.57 L200.52 559.01 Z","area":1397.4244000000472}]},
  {"name":"Fogwater Murk","type":"Wetland","x":224.29,"y":512.88,"description":"A sprawling wetland northwest of Ront.","location":"West of the mountains.","geometry":[{"kind":"area","d":"M106.52 512.26 L116.73 513.5 L124.65 517.22 L134.24 521.77 L145.29 520.53 L153.42 513.29 L161.34 503.77 L171.55 501.71 L181.76 501.71 L190.73 494.26 L199.06 488.46 L202.61 484.95 L210.95 485.15 L213.03 490.53 L211.15 498.6 L214.7 505.64 L222.41 506.26 L228.25 501.5 L228.46 492.81 L234.71 483.5 L241.8 476.47 L252.43 473.78 L265.56 475.43 L273.48 482.26 L281.61 485.57 L288.7 495.71 L292.03 502.95 L289.53 511.43 L281.19 517.43 L274.73 523.22 L267.02 530.05 L261.39 536.46 L253.68 542.67 L249.51 550.32 L243.67 556.94 L234.5 563.77 L223.04 562.53 L213.86 558.39 L205.94 555.29 L195.52 557.57 L186.56 563.98 L184.89 571.84 L181.56 578.46 L173.84 584.67 L172.18 593.36 L162.8 599.98 L153.62 603.49 L148 606.81 L142.37 601.84 L134.66 595.01 L128.19 586.94 L122.36 576.39 L117.56 563.36 L112.35 554.05 L106.52 550.74 Z","area":12277.559800000003}]},
  {"name":"Marshside Wood","type":"Forest","x":299.74,"y":538.32,"description":"Woodland between the Fogwater Murk and the mountains.","location":"Northeast of Ront.","geometry":[{"kind":"area","d":"M283.9 518.88 L290.78 516.39 L299.33 517.64 L304.75 522.19 L311.62 522.19 L318.09 523.43 L324.34 525.91 L323.3 534.39 L318.5 541.43 L312.88 548.46 L307.87 556.74 L300.79 565.84 L294.32 573.08 L288.07 568.74 L285.15 561.91 L282.23 551.57 L280.57 542.88 L280.57 535.01 Z","area":1572.104399999982}]},
  {"name":"Sculpted Flatlands","type":"Plain","x":239.92,"y":642.6,"description":"Open lowlands south of Ront.","location":"Western Erithael.","geometry":[{"kind":"area","d":"M176.34 609.91 L184.68 605.15 L194.27 601.01 L200.32 606.81 L207.82 611.36 L217.82 613.84 L228.66 610.53 L234.5 602.87 L243.67 595.63 L254.72 591.7 L263.06 592.53 L266.6 603.7 L268.48 611.56 L270.14 620.25 L268.27 629.36 L269.31 638.67 L273.06 652.32 L176.34 652.32 L178.85 643.63 L175.09 635.15 L169.67 626.46 Z","area":4601.37475000001},{"kind":"area","d":"M198.23 604.32 L251.59 604.32 L257.22 620.46 L259.1 632.46 L256.8 645.29 L259.3 654.8 L255.55 667.63 L258.05 682.11 L266.81 689.35 L280.77 691.84 L289.95 697.84 L288.7 710.25 L281.82 715.84 L275.15 723.7 L266.81 724.73 L257.43 715.84 L249.51 708.39 L240.34 700.94 L230.75 696.18 L223.04 687.28 L211.36 680.87 L203.23 672.6 L196.77 666.39 L190.31 659.77 L187.81 652.94 L193.23 648.39 L195.52 638.46 L195.31 628.94 L197.61 617.98 Z","area":6316.721050000029},{"kind":"area","d":"M178.85 824.04 L188.64 819.49 L198.44 814.31 L203.02 817 L211.36 820.52 L223.66 818.87 L232.62 813.07 L240.96 810.18 L250.34 812.45 L261.18 815.97 L270.56 823 L278.27 830.04 L283.28 838.52 L277.44 845.35 L271.81 850.31 L268.48 857.76 L261.39 861.07 L253.26 862.31 L245.96 869.35 L239.5 876.17 L235.54 887.14 L231.79 895 L223.24 903.48 L218.87 908.04 L213.24 905.14 L207.61 901 L201.77 900.17 L193.85 899.97 L185.93 901.21 L177.8 899.76 L173.63 895 L173.63 886.73 L173.84 878.66 L172.59 870.59 L172.38 861.07 L173.63 852.8 L178.64 847.62 L178.64 837.69 Z","area":6975.321899999966}]},
  {"name":"Riftborne River","type":"River","x":274.52,"y":554.26,"description":"A river running from the forests northeast of Ront into Brackenloch.","location":"Western Erithael.","geometry":[{"kind":"line","d":"M320.8 522.6 L312.88 522.6 L307.66 523.84 L299.74 523.22 L294.95 526.12 L291.82 531.5 L289.11 538.53 L283.69 542.46 L281.4 547.84 L276.4 553.43 L272.02 557.57 L270.56 564.81 L268.06 571.22 L263.68 578.67"},{"kind":"line","d":"M195.1 591.29 L189.48 592.12 L185.52 594.6 L181.76 598.12 L175.51 600.18 L168.42 600.39 L161.54 602.25 L154.67 605.36 L148.41 603.49 L142.58 605.36 L142.78 611.15 L140.49 615.91 L132.15 619.63 L123.19 621.7 L114.85 627.08 L106.52 632.46"},{"kind":"line","d":"M192.81 592.74 L187.81 592.94 L182.18 596.05 L177.59 601.43 L172.8 604.94 L166.55 607.01 L161.54 607.22 L155.71 607.22 L150.08 606.6 L144.04 605.98 L139.66 608.25 L140.91 612.39 L138.82 616.74 L134.66 619.84 L129.03 620.46 L124.65 622.74 L118.4 623.36 L114.64 625.63 L110.89 626.87 L105.89 628.53 L101.72 632.25 L96.3 635.36 L93.38 638.87 L89.84 641.36 L88.17 645.91 L85.67 649.22"}]},
  {"name":"Blistering Wastes","type":"Plain","x":247.01,"y":267.3,"description":"A broad arid expanse crossed by several rivers.","location":"Northwestern Erithael.","geometry":[{"kind":"area","d":"M258.26 219.3 L268.89 212.27 L282.44 212.89 L292.86 210.41 L299.95 214.13 L300.16 225.1 L295.16 237.09 L296.41 245.58 L293.91 254.68 L294.95 261.3 L300.37 267.92 L293.7 278.06 L285.99 284.89 L275.56 288.61 L266.18 293.37 L255.55 296.68 L243.46 301.44 L232.42 306.4 L219.91 311.57 L207.61 312.2 L199.27 305.37 L195.1 295.23 L189.27 285.51 L181.56 275.58 L176.97 266.47 L171.97 256.13 L177.18 251.58 L184.89 252.61 L194.27 256.34 L201.77 252.2 L207.61 241.23 L215.11 235.44 L223.87 236.27 L231.79 235.65 L240.13 232.34 L249.51 225.1 Z","area":7835.056700000005}]},
  {"name":"Barren Veins","type":"Plain","x":331.84,"y":213.51,"description":"A stretch of arid land threaded by river channels.","location":"North of the Scorching Sands.","geometry":[{"kind":"area","d":"M308.29 191.99 L323.3 189.3 L336.43 191.99 L346.43 194.48 L355.61 190.75 L364.99 191.99 L372.28 192.82 L383.95 190.96 L395.21 190.75 L406.68 195.3 L414.39 203.16 L423.56 212.89 L433.56 218.27 L435.86 219.72 L435.86 236.27 L427.52 240.4 L415.64 240.4 L406.68 240.61 L396.46 245.58 L383.54 253.03 L373.12 259.85 L363.94 262.75 L351.02 266.47 L340.81 269.78 L329.34 274.54 L317.25 277.44 L306 280.54 L295.78 280.96 L300.37 267.09 L294.53 259.23 L295.16 252.82 L297.87 243.92 L300.16 232.34 L300.58 222.41 L301.2 214.34 L303.91 204.41 L306.41 198.61 Z","area":8659.133050000019}]},
  {"name":"Scorching Sands","type":"Plain","x":307.66,"y":326.88,"description":"A vast desert region south of the Barren Veins.","location":"Western Erithael.","geometry":[{"kind":"area","d":"M211.36 312.82 L224.7 307.85 L239.92 304.95 L254.51 301.02 L270.14 295.23 L282.03 292.54 L293.49 291.51 L306.62 290.47 L321 287.58 L336.43 286.33 L353.52 284.89 L366.03 283.02 L380.41 279.71 L396.25 280.75 L407.93 287.37 L419.39 294.61 L429.19 306.61 L435.86 312.2 L435.86 347.99 L208.44 347.99 L206.15 340.75 L205.94 329.78 L208.24 320.06 Z","area":12554.775750000008},{"kind":"area","d":"M205.53 309.51 L216.37 304.75 L229.91 300.61 L244.71 295.85 L259.3 293.37 L269.94 288.4 L282.65 286.54 L293.91 282.4 L307.25 282.61 L320.38 279.71 L335.18 276.2 L349.98 274.13 L360.19 273.09 L373.95 269.58 L390.21 270.2 L399.17 278.89 L412.93 289.44 L423.35 296.47 L436.07 298.33 L448.99 304.13 L460.87 304.75 L460.87 326.68 L445.24 327.92 L432.73 328.95 L417.72 336.4 L403.13 340.54 L391.25 337.85 L379.99 340.95 L367.07 344.47 L355.61 352.54 L349.56 361.02 L336.85 361.64 L323.09 362.06 L310.79 368.88 L299.53 375.3 L288.9 381.71 L278.48 388.54 L270.14 394.12 L261.81 378.81 L250.97 371.37 L239.92 366.61 L228.46 364.12 L215.32 360.19 L202.19 357.5 L193.44 352.12 L203.44 341.16 L209.49 330.4 L208.86 319.23 Z","area":17654.827900000033}]},
  {"name":"Crystal Run","type":"River","x":299.12,"y":242.68,"description":"A watercourse flowing south from the northern mountains.","location":"Across the Barren Veins.","geometry":[{"kind":"line","d":"M311.83 167.58 L312.67 170.89 L313.29 175.23 L310.79 180.41 L306.41 183.92 L304.75 188.48 L305.16 191.99 L301.83 196.96 L301.41 201.51 L303.29 205.44 L306.41 208.75 L303.91 212.27 L301.83 217.44 L302.24 221.37 L299.74 224.06 L300.16 227.58 L303.5 231.3 L304.75 235.03 L302.45 239.58 L298.7 243.92 L294.74 248.68 L293.7 252.4 L294.12 257.58 L297.45 262.54 L299.95 266.06"}]},
  {"name":"Blisterflow","type":"River","x":326.84,"y":241.44,"description":"A river system crossing the northwestern arid lands.","location":"Across the Barren Veins.","geometry":[{"kind":"line","d":"M385.41 191.17 L385.21 196.13 L381.66 197.99 L378.95 202.54 L377.7 208.54 L372.49 212.47 L367.9 215.79 L360.19 218.89 L353.31 221.78 L348.52 226.54 L340.39 232.13 L334.97 234.41 L330.38 240.2 L324.76 244.54 L321.63 250.34 L317.46 256.34 L311.62 259.44 L306.2 262.13 L299.74 266.27 L299.53 272.68 L295.78 276.2 L293.49 280.75 L287.03 284.47 L280.57 283.64 L274.73 283.85 L268.06 287.37 L262.22 287.99 L254.09 292.13 L247.01 292.75 L240.75 296.06 L233.25 297.51 L227.2 301.02 L220.53 303.3 L214.7 304.54 L204.28 307.44"}]},
  {"name":"The Glimore Hills","type":"Hill range","description":"Ore-rich hills bordering the northern section of the Skybreak Wall, known for veins of gold, platinum, palladium and osmium.","location":"East of Paravel, along the southern slopes of the northern Skybreak Wall.","x":765.41,"y":424.95,"geometry":[{"kind":"area","d":"M640.34 384.81 L660.14 385.85 L694.54 391.64 L721.63 403.43 L746.65 410.05 L758.53 417.09 L769.16 418.33 L784.17 407.57 L797.93 407.16 L810.22 413.98 L829.61 420.81 L844.41 423.5 L851.91 430.12 L839.82 433.85 L832.11 427.23 L823.98 424.12 L817.94 431.57 L810.22 438.6 L799.38 443.78 L785 443.16 L775 438.19 L763.74 434.05 L748.52 432.19 L737.48 433.43 L725.8 424.54 L716.84 413.36 L703.08 407.78 L691.83 406.54 L677.24 401.36 L655.97 400.12 L641.59 395.16 Z","area":3716.9786500000628}]},
  {"name":"The Dragon's Pass","type":"Landform","description":"A natural stone bridge spanning a ravine over the Dragon’s Ichor, offering a route to Velonar without crossing the swamp.","location":"Crosses the Dragon’s Ichor on the approach to Velonar; exact crossing awaits confirmation."},
  {"name":"Silver Run","type":"River","x":748.94,"y":495.5,"description":"A river descending from the Glimore Hills through the eastern woodland.","location":"East of Athmyr.","geometry":[{"kind":"line","d":"M736.43 413.36 L736.85 418.74 L739.56 423.5 L742.48 428.67 L746.86 432.81 L750.19 437.57 L751.23 442.12 L755.82 445.85 L757.07 449.98 L756.86 454.53 L753.32 456.81 L750.19 461.98 L750.4 466.33 L747.06 471.71 L742.27 475.64 L738.52 481.64 L740.39 487.22 L744.77 491.36 L748.73 495.09 L749.77 499.22 L752.9 503.15 L758.32 505.64 L762.7 508.74 L767.49 517.22"},{"kind":"line","d":"M767.49 442.33 L758.74 446.88 L752.07 451.22 L750.61 455.98 L752.28 461.36 L750.19 467.98 L746.02 473.57 L741.02 478.12 L739.56 484.12 L739.56 489.5 L744.56 495.29 L747.48 499.22 L748.32 506.26 L752.48 510.81 L757.9 514.12 L763.53 514.74 L767.49 518.05 L768.33 521.36 L763.32 525.5 L761.66 527.77 L763.12 531.29 L766.03 533.77 L769.37 538.12 L766.87 541.84 L767.7 543.91 L773.12 545.77 L780.21 548.26"}]},
  {"name":"Goldwater","type":"River","x":761.66,"y":437.16,"description":"A named river shown on the world map.","location":"A tributary of Silver Run south of the Glimore Hills.","geometry":[{"kind":"line","d":"M761.45 430.33 L759.36 434.05 L759.78 440.05 L761.45 441.5 L757.07 447.71"}]},
  {"name":"River Rush","type":"River","x":807.72,"y":425.16,"description":"A named river shown on the world map.","location":"Flows through Whirling Lake east of the Glimore Hills.","geometry":[{"kind":"line","d":"M800.22 413.98 L800.01 416.67 L801.68 419.98 L805.43 421.64 L807.72 425.16 L806.89 429.71 L809.81 436.12"},{"kind":"line","d":"M839.2 433.43 L843.78 434.26 L845.24 437.98 L843.57 440.47 L845.66 443.16 L853.37 443.78 L858.17 446.88 L864 449.16"}]},
  {"name":"Whirling Lake","type":"Lake","x":819.6,"y":440.67,"description":"A named lake shown on the world map.","location":"East of the Glimore Hills.","geometry":[{"kind":"area","d":"M828.98 424.12 L834.4 425.57 L839.2 429.09 L839.41 432.81 L835.03 434.05 L831.9 438.19 L829.82 442.95 L828.57 444.4 L825.86 444.4 L823.98 448.74 L818.77 451.85 L814.39 449.57 L810.02 447.5 L803.34 449.98 L802.3 448.54 L803.55 444.81 L803.14 442.12 L808.14 438.6 L814.39 434.67 L820.65 432.4 L824.61 426.19 Z","area":499.89234999998007}]},
  {"name":"Encompassing Field","type":"Plain","x":799.38,"y":455.57,"description":"A named plain shown on the world map.","location":"Open coastal plain bordering Asri'dan Forest.","geometry":[{"kind":"area","d":"M833.15 442.33 L837.74 435.5 L843.99 433.64 L854 436.74 L860.25 445.22 L868.59 452.47 L880.68 458.05 L879.01 469.84 L875.68 481.02 L875.68 492.81 L872.55 506.88 L876.3 517.02 L849.2 509.98 L848.16 501.91 L845.03 489.71 L846.08 477.91 L841.91 470.88 L840.24 458.47 L834.61 454.12 L829.82 456.6 L821.06 464.05 L813.56 465.09 L806.68 463.22 L792.92 456.19 L782.71 446.26 L792.3 443.36 L801.89 449.36 L813.98 451.85 L819.81 452.05 L827.32 447.29 Z","area":2945.8089000000036},{"kind":"area","d":"M832.11 456.81 L839.82 455.36 L847.33 460.12 L847.74 468.6 L852.54 474.81 L853.58 484.33 L851.08 494.67 L851.29 502.12 L844.41 507.71 L844.2 513.91 L847.95 517.84 L856.92 518.88 L856.08 526.12 L855.66 532.12 L851.29 539.36 L853.37 547.01 L863.59 556.12 L872.55 555.7 L880.26 561.7 L878.8 568.12 L888.18 569.57 L885.47 575.98 L884.85 584.87 L887.76 591.29 L880.26 596.25 L879.84 603.49 L871.09 602.05 L865.46 605.15 L860.25 608.46 L852.12 607.01 L845.24 603.49 L841.91 601.22 L837.53 603.08 L832.11 608.87 L826.9 603.49 L830.65 597.29 L835.86 590.67 L837.95 582.39 L841.91 575.15 L846.08 565.84 L850.87 557.57 L848.37 550.95 L852.95 537.7 L850.66 528.6 L846.91 521.15 L845.45 512.05 L847.54 502.74 L843.78 485.36 L843.57 475.43 L838.99 465.5 Z","area":2703.5471000001708}]},
  {"name":"Horg River","type":"River","x":636.17,"y":425.98,"description":"A named river shown on the world map.","location":"Flows into the Othrin River near Athmyr.","geometry":[{"kind":"line","d":"M620.54 423.09 L625.12 425.36 L632.21 424.54 L638.26 427.23 L645.34 429.92 L650.97 430.54"},{"kind":"line","d":"M613.87 423.5 L618.66 424.54 L620.96 425.98 L625.12 425.98 L630.34 426.4 L636.38 428.26 L641.38 430.95 L646.8 432.81 L649.72 432.19"}]},
  {"name":"Brightscale Lake","type":"Lake","x":891.52,"y":541.01,"description":"A named lake shown on the world map.","location":"On a peninsula along the eastern coast.","geometry":[{"kind":"area","d":"M877.76 537.91 L882.35 535.64 L889.43 535.22 L894.85 533.98 L899.85 536.05 L904.86 540.19 L905.27 544.12 L902.56 546.39 L896.73 547.84 L891.31 546.81 L883.18 547.63 L879.22 546.19 L877.34 542.67 Z","area":299.5783999999694}]},
  {"name":"Comet Run","type":"River","x":386.66,"y":539.36,"description":"A named river shown on the world map.","location":"A short watercourse at the foot of the Skybreak Wall north of Atrical.","geometry":[{"kind":"line","d":"M382.91 533.15 L389.17 532.95 L393.75 535.22 L395.21 538.74"}]},
  {"name":"Red Rapids","type":"River","x":613.04,"y":595.63,"description":"A named river shown on the world map.","location":"Flows into Winedark Lake.","geometry":[{"kind":"line","d":"M613.45 585.08 L611.99 588.81 L613.66 592.74 L614.29 596.67 L611.58 599.77 L612.41 604.12 L614.29 606.6"}]},
  {"name":"Ridgebrook","type":"River","x":649.3,"y":511.84,"description":"A named river shown on the world map.","location":"A tributary of the Othrin River in the Kannon Foothills.","geometry":[{"kind":"line","d":"M632.63 508.95 L637.84 509.15 L642.43 509.98 L647.22 510.81 L650.35 513.5 L652.01 516.81 L655.56 518.88 L659.94 518.88 L664.52 520.53"},{"kind":"line","d":"M626.17 507.08 L632.42 506.46 L637.63 507.5 L641.8 508.12 L645.97 510.39 L649.3 512.46 L654.52 513.08 L660.14 515.98"}]},
  {"name":"River Shurn","type":"River","x":487.97,"y":424.74,"description":"A named river shown on the world map.","location":"A tributary of Dragon's Ichor near Murkmere Swamp.","geometry":[{"kind":"line","d":"M480.46 420.19 L483.38 422.05 L487.76 424.95 L491.93 425.57 L495.89 426.4 L499.02 428.67"}]},
  {"name":"Ravine of Ruin","type":"River","x":316.21,"y":370.54,"description":"A named river shown on the world map.","location":"A desert watercourse feeding the Blasphemous Basin.","geometry":[{"kind":"line","d":"M269.73 398.67 L275.56 395.99 L282.44 392.68 L288.7 389.16 L292.45 386.05 L296.62 385.43 L299.95 381.71 L299.95 377.57 L303.7 374.06 L308.5 371.99 L313.71 370.74 L316.42 367.43 L320.38 364.33 L326.01 363.71 L331.22 363.92 L336.01 362.26 L341.22 363.92 L346.43 364.54 L354.36 361.43"},{"kind":"line","d":"M354.15 360.19 L348.52 362.47 L343.52 362.68 L338.1 360.81 L333.3 360.81 L328.3 362.26 L323.51 362.26 L319.34 363.09 L316.42 365.78 L313.5 369.92 L310.17 371.78 L305.16 372.4 L299.74 375.71 L298.49 380.26 L298.28 382.74 L294.32 384.19 L289.53 383.37 L284.53 385.23 L281.4 389.36 L277.02 393.09 L272.85 395.36 L269.1 397.85"}]},
  {"name":"Mud Lake","type":"Lake","x":597.19,"y":781.21,"description":"A named lake shown on the world map.","location":"West of Fengaze Bog.","geometry":[{"kind":"area","d":"M594.69 774.39 L598.65 775.42 L600.95 776.66 L601.99 779.97 L601.36 783.9 L599.07 786.18 L595.32 785.97 L592.61 783.7 L590.94 780.59 L591.98 776.87 Z","area":96.42700000005425}]},
  {"name":"Lake Hyval","type":"Lake","x":675.57,"y":698.25,"description":"A named lake shown on the world map.","location":"Between Luminar and Wulden.","geometry":[{"kind":"area","d":"M666.19 689.15 L669.73 685.01 L674.53 682.11 L681.4 682.94 L681.4 703.63 L677.03 707.35 L671.61 709.22 L667.23 707.77 L661.19 705.7 L658.68 701.56 L658.89 695.56 Z","area":456.7077500000014},{"kind":"area","d":"M675.57 682.73 L680.15 682.73 L681.82 685.63 L684.74 686.25 L689.33 685.42 L691.41 687.28 L691.62 692.46 L687.24 696.39 L684.95 701.15 L679.95 705.49 L675.57 707.35 L669.73 709.01 L664.94 707.77 L662.85 703.42 L664.1 698.87 L667.86 696.39 L672.23 694.73 L673.48 689.97 L673.69 686.04 Z","area":427.565499999997}]},
  {"name":"Karock River","type":"River","x":645.76,"y":758.25,"description":"A named river shown on the world map.","location":"Connects Red-Eye Lake to the Othrin River.","geometry":[{"kind":"line","d":"M635.34 761.35 L641.18 759.28 L646.59 758.66 L653.47 758.04 L658.27 755.77 L663.69 753.9 L668.48 751.01"}]},
  {"name":"Whitecurrent River","type":"River","x":340.18,"y":789.49,"description":"A named river shown on the world map.","location":"Flows westward toward Twinbridge.","geometry":[{"kind":"line","d":"M390.42 773.76 L383.75 773.76 L377.08 775.63 L371.24 775.83 L365.61 773.76 L359.78 774.39 L353.1 773.14 L349.56 774.18 L346.43 776.45 L346.02 780.8 L343.93 784.94 L341.02 788.45 L336.85 791.97 L333.09 794.66 L330.38 799.83 L327.26 803.56 L323.51 806.04 L318.29 806.66 L313.71 809.14 L310.79 813.69 L308.5 817.42 L307.66 821.76"}]},
  {"name":"Paleflow River","type":"River","x":378.33,"y":766.94,"description":"A named river shown on the world map.","location":"Flows out of Marblemere.","geometry":[{"kind":"line","d":"M383.54 761.97 L380.2 765.28 L377.28 768.39 L376.45 772.52 L374.16 775.21"}]},
  {"name":"Falkven River","type":"River","x":324.55,"y":723.7,"description":"A named river shown on the world map.","location":"A river passing Twinbridge and reaching the southern coast.","geometry":[{"kind":"line","d":"M332.68 703.84 L328.09 713.35 L326.84 719.56 L323.51 724.52 L321.63 730.32 L318.09 734.46 L315.38 740.04 L313.5 746.46 L315.38 752.25 L313.92 758.45 L310.58 764.25 L307.87 769.83 L303.29 776.25 L300.37 782.87 L299.95 787.63 L302.24 794.25 L304.12 800.45 L303.08 805.42 L299.53 810.59 L302.45 815.97 L307.04 819.9 L307.04 826.31 L304.33 831.9 L299.95 838.31 L298.08 844.11"},{"kind":"line","d":"M339.56 675.49 L334.97 681.7 L333.72 686.46 L332.47 690.8 L333.72 695.35 L336.01 700.73 L334.34 705.9 L331.43 711.28 L327.47 715.21 L324.34 722.04 L320.8 726.8 L319.13 731.77 L318.71 736.32 L314.33 741.28 L312.04 746.04 L314.33 750.8 L315.38 757.01 L313.71 762.18 L313.08 767.76 L309.33 773.35 L306.2 779.35 L302.87 784.73 L299.74 791.56"}]},
  {"name":"Hyallion's Reach","type":"Plain","x":341.64,"y":745.01,"description":"A named plain shown on the world map.","location":"Open country north of Twinbridge.","geometry":[{"kind":"area","d":"M333.3 706.73 L347.27 706.32 L361.86 709.63 L366.86 717.7 L370.61 726.39 L365.19 736.94 L364.99 745.42 L370.61 752.45 L370.2 761.35 L363.74 767.76 L354.56 769.01 L344.77 766.32 L336.22 763.63 L326.84 760.73 L316.84 758.25 L318.5 752.04 L316.84 746.04 L320.8 738.18 L325.59 729.7 L328.3 721.42 L330.18 715.21 Z","area":2533.2072500000213}]},
  {"name":"Salitar Forest","type":"Forest","x":383.12,"y":714.39,"description":"A named forest shown on the world map.","location":"The woodland north of Marblemere.","geometry":[{"kind":"area","d":"M359.36 703.84 L386.04 703.84 L394.59 711.7 L398.13 719.97 L397.5 728.46 L394.17 735.7 L391.04 739.21 L383.33 741.7 L376.66 745.83 L370.41 739.83 L364.99 734.46 L361.65 726.59 L359.98 717.9 Z","area":1233.0514499999845},{"kind":"area","d":"M364.57 681.49 L369.78 683.15 L376.87 687.28 L383.33 693.91 L390.62 697.63 L396.67 702.59 L399.17 708.39 L395.21 713.77 L398.96 719.56 L400.63 725.56 L399.8 732.8 L394.38 736.73 L387.92 738.18 L380.2 734.46 L373.32 730.94 L366.86 725.97 L362.48 718.32 L361.86 709.84 L362.28 700.73 L364.15 691.84 Z","area":1477.6922499999928}]},
  {"name":"Nurn's Cape","type":"Cape","x":271.6,"y":877,"description":"A named cape shown on the world map.","location":"The cape southwest of Twinbridge.","geometry":[{"kind":"area","d":"M268.48 857.14 L274.1 856.52 L278.27 861.07 L279.32 867.28 L277.65 873.28 L276.19 879.48 L275.15 886.11 L271.81 891.07 L265.77 891.07 L264.52 883.83 L264.72 877.21 L267.64 871.21 L266.39 865 Z","area":363.0093499999639},{"kind":"area","d":"M268.06 859.42 L273.69 855.9 L277.44 858.38 L277.02 866.66 L275.77 871.83 L276.19 878.04 L278.27 883 L275.98 887.76 L275.77 893.14 L273.06 898.1 L275.98 903.28 L272.65 905.35 L267.02 904.52 L264.52 902.24 L265.77 897.48 L263.27 892.1 L263.27 886.73 L261.39 881.35 L263.27 874.73 L266.39 870.38 L267.43 863.97 Z","area":539.5211999999738}]},
  {"name":"Sern River","type":"River","x":765.82,"y":740.04,"description":"A named river shown on the world map.","location":"Flows south from Weeping Lake toward the Basin of Giants.","geometry":[{"kind":"line","d":"M763.53 710.46 L760.41 717.08 L761.03 720.59 L766.45 721.84 L769.16 724.52 L769.16 727.42 L764.99 729.9 L759.99 731.35 L756.03 734.66 L757.49 737.35 L762.49 737.56 L765.62 740.46 L764.57 743.56 L760.2 744.59 L756.65 748.94 L756.24 753.49 L753.32 757.83 L752.9 763.21 L748.73 765.49 L745.19 770.45"},{"kind":"line","d":"M762.91 712.11 L760.2 716.66 L759.15 721.01 L759.36 723.9 L763.74 725.97 L767.7 728.04 L768.74 730.73 L766.45 733.83 L761.66 735.49 L756.86 737.77 L755.19 740.46 L759.36 742.11 L763.12 743.35 L765.62 746.25 L763.32 748.94 L760.41 750.59 L757.9 755.14 L758.11 759.49 L755.82 764.25 L751.03 768.39 L747.27 771.9"}]},
  {"name":"Deepwash","type":"River","x":807.1,"y":672.8,"description":"A named river shown on the world map.","location":"Runs from Trenchdepth Lake to Deephaven.","geometry":[{"kind":"line","d":"M791.46 669.49 L794.59 671.56 L798.76 672.18 L805.85 672.39 L812.1 675.29 L819.6 675.7 L824.81 678.18 L829.19 680.87 L833.36 682.53"}]},
  {"name":"Frothing Rush","type":"River","x":698.5,"y":754.11,"description":"A named river shown on the world map.","location":"A tributary of the Othrin River.","geometry":[{"kind":"line","d":"M712.05 747.28 L707.88 749.35 L704.33 750.39 L699.12 752.45 L695.79 755.77 L693.7 760.52"},{"kind":"line","d":"M712.46 748.32 L708.5 749.77 L702.87 753.28 L698.5 756.18 L693.49 763.01"}]},
  {"name":"Witherplains","type":"Island","x":877.97,"y":680.46,"description":"A named island shown on the world map.","location":"An island off the coast of Deephaven.","geometry":[{"kind":"area","d":"M867.96 670.53 L874.84 670.73 L880.89 672.18 L884.01 670.94 L887.35 672.6 L890.68 676.73 L891.93 681.91 L889.85 687.91 L885.47 689.97 L880.68 689.77 L875.68 692.04 L872.34 692.87 L870.26 688.73 L866.71 685.01 L865.04 680.46 L863.17 676.94 L864.42 672.6 Z","area":466.7577500001644}]},
  {"name":"Breezevale Isle","type":"Island","x":903.19,"y":747.7,"description":"A named island shown on the world map.","location":"A hilly island southeast of Witherplains.","geometry":[{"kind":"area","d":"M909.23 717.7 L914.24 717.9 L917.36 721.42 L914.86 726.59 L911.32 730.11 L910.49 734.66 L912.99 741.49 L914.24 746.25 L918.2 751.21 L921.74 755.35 L921.53 760.11 L916.74 762.59 L910.9 759.9 L907.98 763.21 L905.07 769.01 L901.31 773.14 L897.98 775.01 L894.23 772.94 L890.68 768.8 L888.39 764.04 L885.47 760.11 L883.39 756.39 L885.26 750.8 L888.81 746.25 L890.89 742.11 L886.93 738.59 L883.39 736.32 L882.76 732.39 L885.89 728.87 L891.52 728.04 L896.73 729.49 L901.11 727.01 L904.65 721.01 Z","area":1284.659500000067}]},
  {"name":"Howling Wood","type":"Forest","x":285.78,"y":606.6,"description":"A named forest shown on the world map.","location":"Woodland on the western side of the mountain chain, around Stormwall Lake.","geometry":[{"kind":"area","d":"M273.27 580.53 L282.23 579.5 L289.74 579.5 L295.37 580.53 L297.66 584.87 L294.12 592.53 L292.45 599.15 L292.66 605.36 L288.9 611.77 L286.4 619.63 L282.03 627.08 L285.99 633.91 L285.15 646.11 L276.19 651.08 L269.73 645.7 L267.23 636.18 L267.64 626.05 L269.73 618.39 L270.98 610.74 L268.48 603.91 L269.52 594.18 Z","area":1363.7761999999784},{"kind":"area","d":"M262.43 604.32 L305.37 604.32 L302.66 614.46 L295.99 623.36 L290.99 629.77 L288.9 635.36 L285.78 642.39 L282.44 649.01 L275.77 649.42 L268.06 647.98 L262.85 641.56 L258.68 634.53 L255.34 626.46 L256.8 617.98 Z","area":1543.1676499999885},{"kind":"area","d":"M287.44 675.49 L294.12 678.6 L301.2 682.32 L308.71 682.32 L315.17 677.77 L319.34 674.25 L326.42 672.39 L336.64 674.66 L335.8 682.11 L329.97 688.94 L324.13 693.28 L316.63 696.59 L307.46 696.59 L299.95 694.94 L293.28 691.84 L288.9 686.46 Z","area":737.9622000000381}]},
  {"name":"Sunspire Run","type":"River","x":283.69,"y":579.5,"description":"A named river shown on the world map.","location":"A watercourse flowing toward Brackenloch from the eastern mountains.","geometry":[{"kind":"line","d":"M236.79 580.32 L244.92 579.08 L252.63 579.29 L261.39 578.05 L268.68 579.29 L275.36 580.12 L283.28 579.5 L290.57 580.32 L297.87 578.88"}]},
  {"name":"Darrion Highlands","type":"Hill range","x":85.88,"y":594.39,"description":"A named hill range shown on the world map.","location":"On the western coast southwest of Brackenloch.","geometry":[{"kind":"area","d":"M49.82 567.7 L107.35 567.7 L111.31 578.88 L116.73 584.87 L127.98 593.36 L138.62 605.56 L140.49 611.98 L134.45 617.56 L124.65 622.53 L114.44 623.98 L105.06 628.74 L96.09 633.49 L89.42 640.94 L87.13 648.8 L82.96 651.29 L76.71 647.56 L68.16 641.36 L61.28 634.94 L55.24 628.32 L48.15 624.39 L41.69 621.49 L41.27 609.49 L44.61 601.43 L43.77 595.43 L47.94 586.94 L50.03 577.63 Z","area":5315.736700000007}]},
  {"name":"Wyndric Crag","type":"Hill range","x":156.33,"y":643.01,"description":"A named hill range shown on the world map.","location":"Hill country surrounding the Aelorin Vale.","geometry":[{"kind":"area","d":"M85.05 650.25 L91.3 644.25 L90.05 639.49 L99.64 632.67 L108.39 627.7 L117.56 625.22 L126.53 620.67 L135.91 616.53 L143.83 608.25 L152.37 606.18 L164.05 607.43 L174.68 612.6 L180.93 621.7 L192.19 627.49 L194.48 633.49 L186.56 635.56 L176.34 634.32 L170.92 637.01 L170.72 645.7 L176.34 648.18 L188.85 653.77 L200.11 661.01 L210.32 668.25 L221.99 672.18 L231.37 682.53 L237.42 693.08 L249.09 703.22 L259.1 713.77 L266.81 724.73 L275.98 736.94 L275.98 754.94 L248.67 750.8 L241.38 741.49 L233.46 733.01 L226.79 720.8 L219.91 709.42 L210.95 700.53 L201.57 692.66 L193.02 685.42 L181.56 681.08 L171.13 675.7 L163.42 667.01 L150.29 659.15 L140.91 652.73 L133.61 645.29 L127.15 644.05 L119.44 649.01 L112.14 654.8 L103.81 659.15 L94.63 659.56 Z","area":7099.878299999975}]},
  {"name":"Aelorin Vale","type":"Valley","x":181.35,"y":704.04,"description":"A named valley shown on the world map.","location":"An enclosed mountain valley containing Culthyrus.","geometry":[{"kind":"area","d":"M157.38 679.84 L163.21 680.04 L166.55 682.53 L173.84 686.04 L179.05 691.84 L184.26 693.49 L188.64 692.46 L193.85 696.59 L200.94 699.7 L207.4 701.35 L211.15 706.32 L215.74 710.25 L220.33 716.66 L223.04 722.66 L221.78 727.63 L216.16 733.01 L210.11 732.39 L202.82 729.7 L196.77 725.77 L189.89 721.01 L184.26 716.46 L179.05 711.7 L174.68 705.28 L169.88 701.77 L164.67 696.18 L161.13 689.97 Z","area":1392.8156999999992}]},
  {"name":"Cerias River","type":"River","x":201.77,"y":796.94,"description":"A named river shown on the world map.","location":"Watercourse through Aelorin Vale.","geometry":[{"kind":"line","d":"M211.99 705.49 L211.57 709.01 L209.9 712.32 L209.49 716.04 L209.07 718.94 L204.69 721.84 L199.69 724.11 L195.73 723.28"},{"kind":"line","d":"M214.07 750.18 L214.49 754.32 L214.07 758.04 L211.57 761.14 L206.78 765.28 L205.94 769.63 L203.86 773.14 L202.61 776.25 L201.57 780.38 L203.02 785.76 L206.78 791.56"},{"kind":"line","d":"M212.2 752.04 L211.57 757.42 L207.4 761.76 L206.15 767.76 L202.61 773.76 L198.65 777.9 L199.06 782.66 L202.61 787.83 L205.53 791.97 L203.02 796.11 L201.57 800.45 L198.23 806.25 L193.02 808.11 L185.93 809.56 L180.72 812.87 L177.59 818.04 L174.47 822.18 L170.3 828.59 L165.92 832.31 L160.92 837.07 L157.79 841.83 L154.67 847.83 L154.25 852.38 L154.25 856.73"}]},
  {"name":"Stormwall Lake","type":"Lake","x":302.87,"y":660.8,"description":"A named lake shown on the world map.","location":"A mountain-backed lake surrounded by the Howling Wood.","geometry":[{"kind":"area","d":"M297.03 636.6 L302.04 637.22 L304.54 641.36 L305.58 645.91 L308.29 650.25 L313.08 655.01 L317.67 656.25 L319.34 659.98 L318.71 664.73 L317.46 670.53 L315.17 675.91 L312.25 679.63 L307.46 682.32 L302.66 682.32 L297.87 680.46 L294.32 676.94 L289.95 674.25 L286.19 669.08 L283.28 663.7 L282.23 658.73 L283.69 652.94 L287.24 646.73 L291.2 641.77 Z","area":1102.689250000025}]},
  {"name":"Whistling Ridge","type":"Hill range","x":276.81,"y":669.29,"description":"A named hill range shown on the world map.","location":"Hills immediately west of Stormwall Lake.","geometry":[{"kind":"area","d":"M259.1 649.01 L267.02 648.39 L274.94 650.46 L281.4 655.01 L282.03 661.01 L286.4 669.08 L289.95 674.25 L286.82 680.04 L279.73 684.6 L271.6 682.11 L263.89 680.87 L257.01 677.77 L258.47 669.49 L259.1 660.8 Z","area":835.2353499999736}]},
  {"name":"Wyndricbranch","type":"River","x":190.1,"y":763.01,"description":"A named river shown on the world map.","location":"A tributary flowing from Wyndric Crag.","geometry":[{"kind":"line","d":"M181.35 748.73 L180.51 751.63 L182.81 754.52 L188.85 755.77 L189.89 759.28 L192.6 761.76 L195.52 765.9 L198.02 770.45 L202.19 775.21"},{"kind":"line","d":"M179.47 752.25 L178.64 755.77 L182.81 758.04 L185.31 762.39 L188.85 765.7 L191.98 769.83 L195.94 774.39 L199.48 777.9"}]},
  {"name":"Sunbreeze Heath","type":"Plain","x":149.66,"y":788.87,"description":"A named plain shown on the world map.","location":"Heathland along the southwestern coast.","geometry":[{"kind":"area","d":"M90.26 738.59 L142.37 738.59 L152.79 747.28 L161.75 754.11 L170.51 760.73 L179.68 766.94 L187.18 773.35 L192.81 781.01 L197.81 788.04 L199.27 795.28 L197.81 801.69 L189.27 808.31 L179.05 812.45 L172.18 818.87 L170.09 826.73 L162.17 833.35 L157.17 838.11 L149.66 836.24 L141.74 830.25 L137.99 820.73 L132.78 813.07 L125.28 805.42 L118.6 799.63 L111.52 794.87 L104.22 790.73 L94.43 793.42 L99.84 784.52 L104.43 779.56 L107.77 773.56 L103.18 766.73 L96.51 759.28 L91.92 752.66 Z","area":6308.371150000028}]},
  {"name":"Tanglegrowth","type":"Forest","x":125.28,"y":839.97,"description":"A named forest shown on the world map.","location":"A coastal forest southwest of Sunbreeze Heath.","geometry":[{"kind":"area","d":"M106.1 793.42 L111.52 794.66 L119.23 797.56 L123.4 802.73 L129.86 806.87 L134.45 813.69 L138.62 820.73 L143.2 827.56 L150.91 831.07 L159.04 828.59 L164.46 826.73 L170.3 829.83 L175.51 835.83 L175.93 842.04 L171.34 845.97 L164.67 851.55 L158.42 856.52 L152.58 860.86 L144.45 863.35 L137.36 862.93 L130.49 860.66 L123.4 857.14 L114.44 854.86 L108.18 850.31 L103.18 845.35 L101.51 838.31 L103.6 830.87 L101.1 824.87 L99.22 817.42 L98.59 810.18 L102.14 802.73 Z","area":3003.015349999994}]},
  {"name":"Sunken Sands","type":"Desert","x":151.33,"y":177.92,"description":"A named desert shown on the world map.","location":"The arid northwestern coastal lands.","geometry":[{"kind":"area","d":"M87.96 160.55 L104.22 156.82 L118.81 151.24 L130.07 145.65 L141.74 142.55 L152.37 144.62 L164.25 148.34 L176.55 155.17 L187.6 162.61 L195.94 166.13 L209.07 167.79 L216.99 173.79 L217.41 184.13 L211.78 191.37 L202.82 195.1 L193.44 198.82 L184.47 206.89 L171.97 215.79 L162.8 223.85 L154.67 222.61 L143.83 217.65 L132.99 212.68 L123.19 210.61 L114.23 206.68 L108.39 198.82 L101.51 190.13 L95.88 182.06 L90.26 172.75 Z","area":6479.807450000005}]},
  {"name":"Lundric's Pass","type":"Landform","x":217.62,"y":207.1,"description":"A named landform shown on the world map.","location":"The hilly pass east of the Sunken Sands.","geometry":[{"kind":"area","d":"M184.26 206.27 L191.35 198.2 L198.23 192.82 L208.44 192.2 L214.28 195.92 L220.33 200.48 L226.37 195.51 L230.33 188.48 L235.33 181.03 L241.38 177.3 L248.67 181.03 L253.05 189.72 L257.22 197.37 L259.51 202.75 L252.43 204.41 L247.01 206.68 L241.59 212.68 L233.87 216.61 L226.79 219.92 L218.87 218.27 L212.4 214.54 L205.32 213.72 L197.4 209.99 L191.77 213.92 Z","area":1570.575250000009}]},
  {"name":"Wailing Knoll","type":"Hill range","x":228.66,"y":226.34,"description":"A named hill range shown on the world map.","location":"Hills southeast of Lundric’s Pass.","geometry":[{"kind":"area","d":"M212.61 214.75 L220.33 217.85 L229.5 220.34 L239.09 217.85 L245.96 215.16 L242.63 224.06 L244.3 230.68 L239.92 236.47 L233.04 239.78 L224.91 240.82 L216.78 237.09 L210.53 234.2 L205.94 227.58 L205.32 221.99 Z","area":721.8632500000131}]},
  {"name":"Saltstream Quag","type":"Wetland","x":130.9,"y":413.57,"description":"A named wetland shown on the world map.","location":"A coastal wetland in the western desert.","geometry":[{"kind":"area","d":"M105.68 377.99 L110.89 375.71 L118.19 377.99 L124.44 380.47 L129.03 385.02 L132.99 391.64 L135.7 398.47 L139.87 405.5 L141.95 412.12 L141.33 418.12 L135.28 421.02 L129.24 424.74 L129.24 433.64 L125.69 442.33 L118.81 443.57 L114.85 437.98 L107.56 432.6 L99.43 431.16 L96.93 425.98 L103.81 422.05 L112.98 418.54 L120.48 413.98 L123.19 407.36 L119.86 402.61 L113.39 398.05 L108.39 393.71 L105.68 386.88 Z","area":1446.9252499999893}]},
  {"name":"Windbreak Dunes","type":"Desert","x":150.29,"y":470.67,"description":"A named desert shown on the world map.","location":"A broad belt of coastal dunes.","geometry":[{"kind":"area","d":"M124.02 426.19 L135.28 422.88 L144.87 424.95 L155.71 429.5 L168.01 434.05 L178.22 438.81 L187.6 448.33 L190.94 459.09 L193.85 468.6 L184.47 475.64 L175.72 482.05 L171.76 491.57 L164.25 500.88 L155.92 510.81 L145.91 509.36 L136.53 504.6 L128.82 506.88 L118.6 505.43 L109.85 507.71 L101.1 513.08 L91.51 519.7 L79 513.91 L82.75 503.57 L88.8 494.67 L96.93 488.46 L102.14 482.67 L111.31 473.57 L117.15 466.53 L116.94 457.85 L117.98 449.98 L122.57 442.95 Z","area":5829.011950000029}]},
  {"name":"Hills of Sin","type":"Hill range","x":241.38,"y":393.3,"description":"A named hill range shown on the world map.","location":"Hills enclosed by the Blasphemous Basin.","geometry":[{"kind":"area","d":"M225.12 364.95 L230.96 363.3 L238.46 369.5 L243.05 377.37 L242 382.54 L246.8 389.16 L252.22 395.78 L257.43 403.43 L257.01 409.23 L249.92 410.05 L244.09 406.33 L238.25 401.36 L233.25 396.61 L226.37 390.4 L220.53 382.74 L216.99 375.92 L221.16 370.54 Z","area":852.3924499999921}]},
  {"name":"Rustwater","type":"River","x":316,"y":199.03,"description":"A named river shown on the world map.","location":"A tributary of Crystal Run.","geometry":[{"kind":"line","d":"M325.8 187.23 L322.88 191.17 L319.55 195.1 L316.21 198.61 L315.38 202.34 L311 204.61 L306.62 208.75"}]},
  {"name":"River Rend","type":"River","x":362.69,"y":201.1,"description":"A named river shown on the world map.","location":"A tributary of Blisterflow.","geometry":[{"kind":"line","d":"M365.61 191.37 L365.82 195.51 L362.69 199.03 L363.32 203.37 L361.65 206.89 L363.53 211.23 L367.28 215.99"}]},
  {"name":"Inarus River","type":"River","x":391.67,"y":244.75,"description":"A named river shown on the world map.","location":"A river crossing the Barren Veins.","geometry":[{"kind":"line","d":"M418.35 232.54 L413.55 235.65 L407.51 236.27 L402.92 239.78 L398.96 241.65 L394.79 245.99 L389.79 250.75 L382.29 253.85 L376.66 259.02 L371.24 262.75 L366.65 267.92 L363.11 270.82 L357.9 271.44 L353.31 271.44 L347.27 271.85 L340.6 274.33 L334.14 274.75 L327.67 274.75 L321.21 277.64 L315.38 278.89 L308.91 279.51 L303.7 280.33 L297.87 280.13 L293.49 280.54"}]},
  {"name":"Tursten River","type":"River","x":391.04,"y":254.06,"description":"A named river shown on the world map.","location":"A tributary joining the northern desert river network.","geometry":[{"kind":"line","d":"M419.6 248.47 L413.14 251.37 L406.47 253.23 L400.84 255.09 L396.88 259.65 L392.08 262.13 L386.25 263.99 L380.41 264.2 L375.2 265.02"}]},
  {"name":"Yun River","type":"River","x":374.78,"y":265.02,"description":"A named river shown on the world map.","location":"A tributary in the Barren Veins.","geometry":[{"kind":"line","d":"M403.76 257.99 L399.17 260.68 L392.29 260.27 L385.21 261.51 L378.54 262.96 L376.03 265.85 L371.66 267.92 L366.65 269.16 L363.11 270.82"}]},
  {"name":"Frosted Hills","type":"Hill range","x":516.94,"y":835.21,"description":"A named hill range shown on the world map.","location":"Snow-covered hills in the south, north of Winter’s Reach.","geometry":[{"kind":"area","d":"M503.6 824.45 L512.56 823 L520.9 826.31 L528.62 830.66 L537.16 833.76 L540.7 838.11 L537.37 844.93 L531.32 848.24 L523.2 845.76 L515.9 847 L508.4 844.31 L501.31 839.35 L500.27 832.52 Z","area":681.4331999999995}]},
  {"name":"Frostcrown","type":"Mountain range","x":504.23,"y":859.83,"description":"A named mountain range shown on the world map.","location":"A snowy mountain on the western side of Winter’s Reach.","geometry":[{"kind":"area","d":"M499.85 841 L503.6 845.35 L509.02 848.45 L514.23 854.66 L518.82 859.42 L522.57 865.62 L526.32 873.07 L521.32 874.11 L516.32 874.52 L511.31 873.28 L505.89 875.97 L500.68 877.62 L494.85 874.11 L491.3 868.31 L487.97 863.55 L485.47 858.38 L489.01 853.83 L492.14 850.11 L496.51 849.28 Z","area":811.1555999999691}]},
  {"name":"Winter's Reach","type":"Plain","x":530.49,"y":866.24,"description":"A named plain shown on the world map.","location":"The snow-covered land east of Frostcrown.","geometry":[{"kind":"area","d":"M503.39 847 L510.06 845.14 L518.4 847.62 L527.57 846.38 L536.33 847.42 L542.79 851.97 L543 860.45 L546.12 867.9 L545.08 874.93 L537.16 879.28 L529.66 883 L522.36 883 L515.69 890.86 L513.19 899.35 L518.82 907.21 L509.65 909.48 L503.6 905.97 L505.06 900.17 L497.56 895.42 L496.31 890.66 L499.22 883 L496.31 875.97 L500.68 877.62 L507.56 875.35 L511.73 873.48 L518.61 874.93 L526.53 873.07 L522.36 865.21 L517.57 857.35 L509.44 850.52 Z","area":1436.2914000000455}]},
  {"name":"Icy Grove","type":"Forest","x":564.47,"y":872.24,"description":"A named forest shown on the world map.","location":"A woodland among the southern snowfields.","geometry":[{"kind":"area","d":"M544.46 842.45 L550.5 841.62 L554.88 848.87 L561.55 855.07 L568.01 862.73 L574.89 869.76 L578.43 875.14 L585.31 879.07 L592.61 881.76 L599.69 881.76 L604.7 887.35 L600.11 892.73 L592.19 893.55 L583.02 891.07 L575.52 888.59 L568.01 884.45 L559.88 883.42 L553.63 878.24 L548.42 874.93 L545.29 868.11 L543.41 861.28 L539.87 854.66 L540.5 848.45 Z","area":1234.3183000000718}]},
  {"name":"Frostshroud Hollow","type":"Lake","x":541.54,"y":893.76,"description":"A named lake shown on the world map.","location":"A lake in the southern snowfields.","geometry":[{"kind":"area","d":"M538.41 887.76 L544.25 887.35 L548.63 889 L551.13 892.93 L551.13 896.24 L546.96 899.55 L543 900.59 L538 899.55 L534.24 896.86 L531.53 894.38 L531.32 890.86 Z","area":194.53244999994058}]},
  {"name":"Chillwind Plains","type":"Plain","x":600.53,"y":909.28,"description":"A named plain shown on the world map.","location":"Open snow-covered plains on the southern coast.","geometry":[{"kind":"area","d":"M519.65 907.41 L526.74 904.93 L533.2 906.17 L540.29 907.62 L548.21 906.17 L555.71 899.76 L563.63 896.24 L571.35 897.28 L580.31 900.79 L589.06 901.41 L595.94 900.59 L605.11 898.73 L615.12 894.17 L624.71 894.59 L631.17 900.79 L635.13 904.31 L634.92 909.28 L622.42 909.69 L614.49 910.72 L609.91 917.55 L606.99 921.9 L600.11 923.55 L595.94 923.55 L590.31 920.24 L587.6 913.83 L583.02 910.1 L575.31 907.41 L568.22 906.79 L560.72 909.28 L550.5 913 L541.54 911.76 L534.45 911.14 L526.95 912.17 Z","area":1370.011599999969}]},
  {"name":"Starn's Point","type":"Cape","x":507.98,"y":916.52,"description":"A named cape shown on the world map.","location":"A snowy headland at the southern tip of Erithael.","geometry":[{"kind":"area","d":"M499.85 911.55 L505.48 909.69 L511.11 909.9 L515.9 911.35 L520.28 910.93 L519.03 916.31 L517.98 920.03 L514.86 922.1 L509.23 922.52 L503.6 922.72 L498.6 921.28 L495.68 916.93 L497.35 913.83 Z","area":248.5358000000124}]},
  {"name":"Warding River","type":"River","x":483.59,"y":858.38,"description":"A named river shown on the world map.","location":"A river marking the western edge of the southern snowfields.","geometry":[{"kind":"line","d":"M505.06 830.66 L501.31 833.97 L500.06 838.11 L498.6 843.07 L495.06 847.83 L490.89 852.18 L486.93 856.73 L484.84 861.28 L487.55 865.83 L490.47 870.17 L492.97 874.93 L497.14 878.04 L499.64 881.76 L497.97 886.52 L496.1 890.24 L492.55 889.62"}]},
  {"name":"Bilt River","type":"River","x":680.57,"y":783.7,"description":"A named river shown on the world map.","location":"A tributary of the Othrin River south of Derithel.","geometry":[{"kind":"line","d":"M698.29 774.8 L693.29 777.9 L690.58 779.97 L684.32 780.59 L680.57 782.25 L677.03 784.73 L672.86 788.04"}]},
  {"name":"Hymnal's Steps","type":"Hill range","x":691.62,"y":843.07,"description":"A named hill range shown on the world map.","location":"Coastal hills south of Derithel.","geometry":[{"kind":"area","d":"M680.15 821.35 L685.99 820.94 L692.66 823.42 L694.12 826.73 L698.71 829.42 L704.75 831.9 L707.88 836.66 L711.84 841.62 L711.63 848.87 L709.34 855.07 L713.71 859.42 L720.59 862.93 L720.38 867.9 L716.01 871 L707.88 871.21 L702.25 869.97 L697.87 874.52 L693.91 874.73 L688.28 869.97 L683.28 867.69 L678.7 865.83 L674.11 863.55 L669.94 863.55 L666.61 860.86 L660.56 859.42 L655.97 856.31 L662.23 850.52 L667.65 846.59 L671.4 840.18 L675.36 834.38 Z","area":1892.1968500000075}]},
  {"name":"Tidefang Point","type":"Cape","x":740.19,"y":858.38,"description":"A named cape shown on the world map.","location":"A coastal headland east of Hymnal’s Steps.","geometry":[{"kind":"area","d":"M717.47 845.35 L724.14 839.76 L732.27 837.07 L740.6 835.42 L747.48 836.66 L749.36 841.21 L748.52 845.97 L750.4 851.76 L753.32 857.35 L751.23 863.35 L751.65 868.31 L752.9 874.93 L753.74 879.9 L750.61 880.93 L746.23 878.45 L739.98 875.14 L736.02 870.8 L732.47 865.62 L729.56 861.28 L725.39 859 L721.63 859.62 L718.51 862.73 L714.34 860.24 L713.92 856.73 L717.05 851.14 Z","area":1063.1366499999422}]},
  {"name":"Woad Run","type":"River","x":764.16,"y":825.07,"description":"A named river shown on the world map.","location":"A river descending through the Dalian Range to the coast.","geometry":[{"kind":"line","d":"M771.24 806.66 L769.79 810.59 L772.7 813.9 L772.7 817.62 L771.24 821.14 L768.74 822.8 L766.24 825.9 L765.41 831.07 L767.91 835.42 L766.87 839.35 L763.12 842.24"}]},
  {"name":"Spring Fork","type":"River","x":812.52,"y":828.8,"description":"A named river shown on the world map.","location":"A forked watercourse flowing to the southern coast.","geometry":[{"kind":"line","d":"M798.97 813.69 L802.51 817 L805.22 818.25 L806.89 821.97 L810.02 825.49 L814.81 830.66 L818.35 832.73 L821.48 835.62 L823.36 839.56"},{"kind":"line","d":"M812.52 818.25 L810.85 821.35 L811.89 825.07 L813.35 827.56"}]},
  {"name":"Trihorn River","type":"River","x":839.82,"y":803.14,"description":"A named river shown on the world map.","location":"Flows through Dawnveil Reach and Elenthien Forest.","geometry":[{"kind":"line","d":"M829.4 756.59 L826.48 760.94 L823.98 765.49 L825.23 767.97 L832.74 768.59 L836.7 770.66 L836.49 774.8 L834.4 777.7 L835.65 780.18 L841.7 781.63 L845.24 784.32 L844.2 787.63 L840.66 790.32 L838.36 793.83 L841.07 796.73 L843.37 801.07 L841.91 804.59 L845.45 809.76 L847.95 812.45 L852.54 814.11 L853.37 817.83 L852.12 821.35 L855.46 824.87 L857.96 828.8 L862.33 832.52 L862.75 836.04 L866.3 840.38 L871.71 844.31 L874.01 848.45 L874.63 854.04 L877.34 856.52 L881.09 859.83 L886.93 862.52"}]},
  {"name":"Dawnveil Reach","type":"Plain","x":861.29,"y":808.31,"description":"A named plain shown on the world map.","location":"An eastern coastal plain.","geometry":[{"kind":"area","d":"M849.83 776.66 L857.96 779.14 L864.21 781.21 L870.05 785.56 L869.21 790.52 L865.46 796.73 L867.55 803.14 L868.38 808.31 L873.38 813.07 L876.09 819.49 L881.09 826.11 L882.97 829.42 L879.43 831.69 L876.3 827.35 L869 824.04 L865.25 827.14 L861.5 831.07 L857.54 831.07 L850.87 825.07 L847.33 824.25 L843.78 828.59 L839.82 836.87 L833.99 834.8 L829.19 830.66 L832.53 821.97 L836.07 814.31 L841.7 807.07 L844.62 799.63 L843.99 793.21 L843.78 786.8 Z","area":1562.6064500000211}]},
  {"name":"Elenthien Forest","type":"Forest","x":864.42,"y":861.07,"description":"A named forest shown on the world map.","location":"A forest on the southeastern peninsula.","geometry":[{"kind":"area","d":"M847.74 837.49 L851.91 832.52 L856.08 830.45 L860.67 827.14 L866.09 826.52 L870.88 822.8 L875.47 821.14 L880.05 825.49 L884.85 831.28 L889.85 835 L891.93 839.97 L896.94 844.31 L896.94 851.35 L893.6 856.93 L889.43 861.07 L887.76 865.62 L885.06 871.21 L878.8 877 L873.17 881.14 L869 884.24 L862.75 886.93 L857.12 889.21 L852.54 886.73 L848.99 882.17 L844.62 876.8 L842.53 872.04 L840.03 865.62 L841.49 859.42 L844.62 853.21 L845.03 848.04 Z","area":2503.8155499998247}]},
  {"name":"Golemspire","type":"Island","x":804.18,"y":883,"description":"A named island shown on the world map.","location":"A small rocky island off the southern coast.","geometry":[{"kind":"area","d":"M800.84 875.76 L804.39 874.93 L807.31 876.38 L808.76 878.24 L812.93 879.9 L812.72 883 L810.85 884.86 L810.22 887.97 L806.68 890.45 L802.72 890.04 L799.59 888.17 L798.55 885.48 L794.59 884.04 L794.8 880.93 L798.13 878.04 Z","area":185.90024999988964}]}
];

const categoryGroups = [
  {name:"Mountains & hills", types:["Mountain range","Hill range"], color:"#a87638"},
  {name:"Rivers & lakes", types:["River","Lake"], color:"#327d9d"},
  {name:"Forests", types:["Forest"], color:"#467744"},
  {name:"Plains, valleys & deserts", types:["Plain","Valley","Desert"], color:"#b5a451"},
  {name:"Wetlands", types:["Wetland"], color:"#66734e"},
  {name:"Distinctive landforms", types:["Landform"], color:"#9b6151"},
  {name:"Coasts & islands", types:["Cape","Island"], color:"#796c9d"}
];
const groupFor = place => categoryGroups.find(group => group.types.includes(place.type));
const geoHasPosition = place => Number.isFinite(place.x) && Number.isFinite(place.y) && !!place.geometry?.length;
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const initialPoliticalEntry = detailContent.innerHTML;
let previousPoliticalEntry = initialPoliticalEntry;
let selectedGeography = null;
let categoryFilter = "all";

const modeBar = document.createElement("div");
modeBar.className = "atlas-mode-bar";
modeBar.innerHTML = `<div class="atlas-mode-tabs" role="group" aria-label="Map view">
  <button type="button" id="politicalMode" aria-pressed="true">Political</button>
  <button type="button" id="geographyMode" aria-pressed="false">Geography</button>
</div><label id="geographyFilterWrap" class="geography-filter" hidden>Landmark type
  <select id="geographyFilter" aria-label="Filter geographical landmarks">
    <option value="all">All geography</option>
    ${categoryGroups.map((group,i)=>'<option value="'+i+'">'+escapeHtml(group.name)+'</option>').join("")}
  </select>
</label>`;
viewport.before(modeBar);

const mapKey = document.querySelector(".map-key");
const originalMapKey = mapKey.innerHTML;
const geographyMapKey = '<span><i class="key-swatch geo-area-swatch"></i> Hover terrain or waterway to explore</span>';
const settlementIndex = document.querySelector(".settlement-index");
const geographyIndex = document.createElement("div");
geographyIndex.className = "geography-index";
geographyIndex.hidden = true;
geographyIndex.innerHTML = `<p class="panel-kicker">GEOGRAPHICAL REGISTER</p>
<label class="geography-search-label" for="geographySearch">Find a landmark</label>
<input id="geographySearch" type="search" placeholder="Search names…" autocomplete="off">
<p class="index-note" id="geoCount"></p>
<div class="geography-list" id="geographyList"></div>`;
settlementIndex.after(geographyIndex);

const NS = "http://www.w3.org/2000/svg";
const geoLayer = document.createElementNS(NS,"g");
geoLayer.id = "geographyLayer";
geoLayer.setAttribute("class","geography-layer");
geoLayer.setAttribute("aria-label","Geographical landmarks");
svg.appendChild(geoLayer);
const geoTooltip=document.createElement("div");
geoTooltip.id="geoTooltip";
geoTooltip.className="geo-tooltip";
geoTooltip.hidden=true;
geoTooltip.setAttribute("aria-hidden","true");
viewport.appendChild(geoTooltip);
function displayGeoTooltip(event,place) {
  if (dragging && dragMoved) {geoTooltip.hidden=true;return;}
  const rect=viewport.getBoundingClientRect();
  geoTooltip.textContent=place.name;
  geoTooltip.hidden=false;
  const left=Math.max(4,Math.min(event.clientX-rect.left+12,rect.width-geoTooltip.offsetWidth-8));
  const top=Math.max(4,Math.min(event.clientY-rect.top+14,rect.height-geoTooltip.offsetHeight-8));
  geoTooltip.style.left=left+"px";geoTooltip.style.top=top+"px";
}
viewport.addEventListener("pointerleave",()=>{geoTooltip.hidden=true;});
svg.setAttribute("role","group");
svg.setAttribute("aria-label","Interactive atlas map of Erithael");

function showGeographyEntry(place) {
  selectedGeography = place;
  const mapped = geoHasPosition(place);
  detailContent.innerHTML = `<p class="panel-kicker">GEOGRAPHY · ${escapeHtml(place.type.toUpperCase())}</p>
    <h2>${escapeHtml(place.name)}</h2>
    <p>${escapeHtml(place.description)}</p>
    <div class="panel-note"><strong>Location</strong><p>${escapeHtml(place.location)}</p>
    ${!mapped ? "<strong>Map status</strong><p>Not yet mapped: precise location requires confirmation.</p>" :
      place.approximate ? "<strong>Map status</strong><p>Approximate position based on the geographical record.</p>" : ""}
    </div>`;
  geoLayer.querySelectorAll(".geography-region").forEach(pin=>{
    const selected=pin.dataset.name===place.name;
    pin.classList.toggle("selected",selected);
    pin.setAttribute("aria-pressed",String(selected));
  });
  geographyIndex.querySelectorAll(".geography-entry").forEach(button=>{
    const selected=button.dataset.name===place.name;
    button.classList.toggle("selected",selected);
    button.setAttribute("aria-pressed",String(selected));
  });
}

function centerGeography(place) {
  const w=mapWorld.clientWidth, h=mapWorld.clientHeight;
  const unit=Math.min(w/938,h/931);
  const x=(w-938*unit)/2 + place.x*unit;
  const y=(h-931*unit)/2 + place.y*unit;
  scale=2.5;
  offsetX=viewport.clientWidth/2-x*scale;
  offsetY=viewport.clientHeight/2-y*scale;
  renderTransform();
}

function matchesGeography(place) {
  const search=document.getElementById("geographySearch").value.trim().toLowerCase();
  return (categoryFilter==="all" || categoryGroups[Number(categoryFilter)].types.includes(place.type))
    && (!search || place.name.toLowerCase().includes(search));
}

function renderGeography() {
  const visible=geographyData.filter(matchesGeography);
  const list=document.getElementById("geographyList");
  const mapped=visible.filter(geoHasPosition);
  document.getElementById("geoCount").textContent = `${mapped.length} mapped · ${visible.length-mapped.length} awaiting position`;
  geoLayer.replaceChildren();
  geoTooltip.hidden=true;
  // Larger footprints first, so smaller lakes, hills and named sites remain selectable.
  // All waterways sit above land areas, with an invisible stroke-sized hit target.
  const sizeOf=place=>place.geometry.reduce((n,g)=>n+(g.area||0),0);
  const byPriority=place=>place.geometry.every(g=>g.kind==="line")?1:0;
  const ordered=[...mapped].sort((a,b)=>byPriority(a)-byPriority(b)||sizeOf(b)-sizeOf(a));
  ordered.forEach(place=>{
    const region=document.createElementNS(NS,"g");
    region.setAttribute("class","geography-region"+(place.approximate?" approximate":"")+(place===selectedGeography?" selected":""));
    region.setAttribute("role","button");
    region.setAttribute("tabindex","0");
    region.setAttribute("aria-label",place.name+", "+place.type+(place.approximate?", approximate position":""));
    region.setAttribute("aria-pressed",String(place===selectedGeography));
    region.dataset.name=place.name;
    region.style.setProperty("--geo-color",groupFor(place).color);
    const areaPaths=place.geometry.filter(g=>g.kind==="area").map(g=>g.d).join(" ");
    const linePaths=place.geometry.filter(g=>g.kind==="line").map(g=>g.d).join(" ");
    if(areaPaths){
      const area=document.createElementNS(NS,"path");
      area.setAttribute("class","geo-area");
      area.setAttribute("d",areaPaths);
      region.append(area);
    }
    if(linePaths){
      const hit=document.createElementNS(NS,"path");
      hit.setAttribute("class","geo-line-hit");hit.setAttribute("d",linePaths);
      const line=document.createElementNS(NS,"path");
      line.setAttribute("class","geo-line");line.setAttribute("d",linePaths);
      region.append(hit,line);
    }
    region.addEventListener("pointerenter",event=>displayGeoTooltip(event,place));
    region.addEventListener("pointermove",event=>displayGeoTooltip(event,place));
    region.addEventListener("pointerleave",()=>{geoTooltip.hidden=true;});
    region.addEventListener("click",()=>{if(!dragMoved)showGeographyEntry(place);});
    region.addEventListener("keydown",event=>{
      if(event.key==="Enter"||event.key===" "){event.preventDefault();showGeographyEntry(place);}
    });
    geoLayer.append(region);
  });
  list.replaceChildren();
  categoryGroups.forEach(group=>{
    const items=visible.filter(place=>group.types.includes(place.type)).sort((a,b)=>a.name.localeCompare(b.name));
    if(!items.length)return;
    const section=document.createElement("section");
    section.className="geography-category";
    const heading=document.createElement("h3");
    heading.innerHTML=`<i class="geo-legend-dot" style="--geo-color:${group.color}"></i>${escapeHtml(group.name)}`;
    section.append(heading);
    items.forEach(place=>{
      const button=document.createElement("button");
      button.type="button";
      button.className="geography-entry"+(place===selectedGeography?" selected":"");
      button.dataset.name=place.name;
      button.setAttribute("aria-pressed",String(place===selectedGeography));
      button.innerHTML=`<span>${escapeHtml(place.name)}</span>${geoHasPosition(place)?(place.approximate?'<small>Approx.</small>':''):'<small>Unmapped</small>'}`;
      button.addEventListener("click",()=>{
        if(geoHasPosition(place))centerGeography(place);
        showGeographyEntry(place);
        // On narrow displays, bring the selected entry into view.
        if(window.matchMedia("(max-width: 950px)").matches)detailContent.scrollIntoView({block:"nearest"});
      });
      section.append(button);
    });
    list.append(section);
  });
  if(!visible.length){
    const empty=document.createElement("p");
    empty.className="index-note";
    empty.textContent="No matching landmarks.";
    list.append(empty);
  }
}
function setAtlasMode(mode) {
  if(mode===mapMode)return;
  if(mapMode==="political")previousPoliticalEntry=detailContent.innerHTML;
  mapMode=mode;
  const geography=mode==="geography";
  mapWorld.classList.toggle("geography",geography);
  document.getElementById("politicalMode").setAttribute("aria-pressed",String(!geography));
  document.getElementById("geographyMode").setAttribute("aria-pressed",String(geography));
  document.getElementById("geographyFilterWrap").hidden=!geography;
  settlementIndex.hidden=geography;
  geographyIndex.hidden=!geography;
  mapKey.innerHTML=geography?geographyMapKey:originalMapKey;
  geoTooltip.hidden=true;
  if(geography){
    if(selectedGeography)showGeographyEntry(selectedGeography);
    else detailContent.innerHTML='<p class="panel-kicker">GEOGRAPHICAL LANDMARKS</p><h2>Geography of Erithael</h2><p>Hover over a named terrain feature or waterway to reveal its outline and name, then click to open its atlas entry. You can also use the register below.</p><div class="panel-note"><strong>Map positions</strong><p>Interactive outlines follow the map artwork; terrain edges and river courses are hand-traced approximations. Sites without a precise location appear in the register only.</p></div>';
    renderGeography();
  }else detailContent.innerHTML=previousPoliticalEntry;
  resetMap();
}
document.getElementById("geographyMode").addEventListener("click",()=>setAtlasMode("geography"));
document.getElementById("politicalMode").addEventListener("click",()=>setAtlasMode("political"));
document.getElementById("geographyFilter").addEventListener("change",event=>{categoryFilter=event.target.value;renderGeography();});
document.getElementById("geographySearch").addEventListener("input",renderGeography);
renderGeography();
