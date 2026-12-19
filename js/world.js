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

let scale = 1;
let offsetX = 0;
let offsetY = 0;
let dragging = false;
let startX = 0;
let startY = 0;
let startOffsetX = 0;
let startOffsetY = 0;

function renderTransform() {
  mapWorld.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`;
  const regional = scale >= 1.7;
  mapWorld.classList.toggle("regional", regional);
  zoomReadout.textContent = `${regional ? "Regional view" : "World view"} · ${Math.round(scale * 100)}%`;
  mapHint.textContent = regional
    ? "Political territories are hidden at this scale. Select a confirmed landmark to inspect it."
    : "Select a highlighted territory. Zoom in to reveal the landmark layer.";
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
  if (event.target.closest(".territory, .landmark-pin")) return;
  dragging = true;
  viewport.classList.add("dragging");
  startX = event.clientX;
  startY = event.clientY;
  startOffsetX = offsetX;
  startOffsetY = offsetY;
  viewport.setPointerCapture(event.pointerId);
});
viewport.addEventListener("pointermove", event => {
  if (!dragging) return;
  offsetX = startOffsetX + event.clientX - startX;
  offsetY = startOffsetY + event.clientY - startY;
  renderTransform();
});
function stopDragging() {
  dragging = false;
  viewport.classList.remove("dragging");
}
viewport.addEventListener("pointerup", stopDragging);
viewport.addEventListener("pointercancel", stopDragging);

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
