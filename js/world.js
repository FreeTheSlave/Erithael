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
let startX = 0;
let startY = 0;
let startOffsetX = 0;
let startOffsetY = 0;

function renderTransform() {
  mapWorld.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`;
  const regional = scale >= 1.7;
  mapWorld.classList.toggle("regional", regional);
  zoomReadout.textContent = `${regional ? "Regional view" : "World view"} · ${Math.round(scale * 100)}%`;
  mapHint.textContent = mapMode === "geography"
    ? "Select a geographic marker or register entry. Scroll to zoom; drag to pan."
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
  if (event.target.closest(".territory, .landmark-pin, .geography-pin")) return;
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

/* Geographic atlas — map positions are in the original 938 × 931 viewBox.
   Entries with no coordinates are deliberately retained as register-only records.
   Region and river markers identify a representative place, not full boundaries. */
const geographyData = [
  {
    "name": "The Anvil of the Stars",
    "type": "Landform",
    "x": 441.9,
    "y": 562.74,
    "description": "A towering, flat-topped mountain renowned as a site of mystical power. The ruins of an ancient temple crown its plateau.",
    "location": "Near Everlight, within the Silent Wood."
  },
  {
    "name": "Lake Mystrum",
    "type": "Lake",
    "x": 375.62,
    "y": 596.05,
    "description": "A deep, mysterious lake nestled against the Skybreak Wall. At night, luminous moss and fireflies lend the shore an otherworldly appearance.",
    "location": "Southwest of Atrical, on the edge of the Silent Wood."
  },
  {
    "name": "Moongleam River",
    "type": "River",
    "x": 406.88,
    "y": 557.98,
    "description": "A river famed for its unusually bright reflection of moonlight. It flows from the Skybreak Wall through the Silent Wood, around the Anvil of the Stars and past Everlight.",
    "location": "Between Atrical and Everlight."
  },
  {
    "name": "Deadwater",
    "type": "River",
    "x": 406.88,
    "y": 569.57,
    "description": "An exceptionally slow-moving river, almost still in places. Fish and most other freshwater life are absent from its waters.",
    "location": "South of Atrical; joins the Moongleam River."
  },
  {
    "name": "Silent Wood",
    "type": "Forest",
    "x": 415.64,
    "y": 537.5,
    "description": "A woodland at the foot of the Skybreak Wall, traversed by the Moongleam and Deadwater rivers.",
    "location": "East of Atrical and around Lake Mystrum."
  },
  {
    "name": "Skybreak Wall",
    "type": "Mountain range",
    "x": 372.91,
    "y": 523.02,
    "description": "A dramatic mountain range from which the Moongleam River and Deadwater descend.",
    "location": "West of Atrical and Lake Mystrum.",
    "approximate": true
  },
  {
    "name": "Kannon Foothills",
    "type": "Hill range",
    "x": 485.05,
    "y": 507.08,
    "description": "A broad expanse of foothills north of Misting Lake.",
    "location": "Between the Silent Wood and the eastern forests."
  },
  {
    "name": "Azren's Lake",
    "type": "Lake",
    "x": 539.04,
    "y": 508.95,
    "description": "A large lake framed by the Kannon Foothills.",
    "location": "North of Garn’s Hill."
  },
  {
    "name": "Swalden Lake",
    "type": "Lake",
    "x": 426.89,
    "y": 483.91,
    "description": "A lake below the mountains at the edge of Murkmere Swamp.",
    "location": "North of the Silent Wood."
  },
  {
    "name": "Gilded Plain",
    "type": "Plain",
    "x": 474.63,
    "y": 632.67,
    "description": "Open grassland south of Everlight and Garn’s Hill, extending toward Luminar.",
    "location": "Central and southeastern Erithael."
  },
  {
    "name": "Misting Lake",
    "type": "Lake",
    "x": 663.9,
    "y": 613.01,
    "description": "A U-shaped lake whose waters produce a dense, cool mist after sunset. A peninsula reaches into the lake from the north.",
    "location": "Beside Greylake, south of the Kannon Foothills."
  },
  {
    "name": "Winedark Lake",
    "type": "Lake",
    "x": 618.04,
    "y": 612.6,
    "description": "A small lake west of Greylake, fed by the Red Rapids.",
    "location": "West of Misting Lake."
  },
  {
    "name": "Asri'dan Forest",
    "type": "Forest",
    "x": 726.01,
    "y": 530.26,
    "description": "A vast eastern woodland crossed by rivers that feed several lakes.",
    "location": "East of the Kannon Foothills, surrounding Caranath."
  },
  {
    "name": "Lake of Silver Souls",
    "type": "Lake",
    "x": 768.95,
    "y": 574.94,
    "description": "A prominent lake in the eastern woodland.",
    "location": "At Caranath, within Asri’dan Forest."
  },
  {
    "name": "Othrin River",
    "type": "River",
    "x": 698.29,
    "y": 634.32,
    "description": "A major river flowing through the eastern woodlands and southern plains.",
    "location": "South of the Lake of Silver Souls."
  },
  {
    "name": "Mithril River",
    "type": "River",
    "x": 723.93,
    "y": 586.12,
    "description": "A river flowing from the Lake of Silver Souls toward the Othrin River.",
    "location": "In Asri’dan Forest."
  },
  {
    "name": "The Tribute",
    "type": "River",
    "x": 584.06,
    "y": 549.7,
    "description": "A winding river descending through the Kannon Foothills.",
    "location": "North of Garn’s Hill."
  },
  {
    "name": "Trenchdepth Lake",
    "type": "Lake",
    "x": 786.25,
    "y": 654.18,
    "description": "An elongated lake in southeastern Asri’dan Forest.",
    "location": "Northwest of Deephaven."
  },
  {
    "name": "Sungleam Lake",
    "type": "Lake",
    "x": 628.67,
    "y": 405.71,
    "description": "A lake directly south of Paravel.",
    "location": "Crestara Kingdom."
  },
  {
    "name": "Stonespire Lake & the Spire of the Star",
    "type": "Landform",
    "x": 621.79,
    "y": 455.98,
    "description": "A tall natural rock spire in Stonespire Lake, containing a series of natural caverns.",
    "location": "Stonespire Lake, southwest of Athmyr.",
    "approximate": true
  },
  {
    "name": "Dragon's Ichor",
    "type": "River",
    "x": 526.74,
    "y": 448.95,
    "description": "A river winding along the eastern side of Murkmere Swamp.",
    "location": "East of Velonar, draining into Azren’s Lake."
  },
  {
    "name": "Murkmere Swamp",
    "type": "Wetland",
    "x": 457.74,
    "y": 456.19,
    "description": "An expansive wetland south of the Velonar mountain pass.",
    "location": "Between Velonar, Kannon Foothills and the Silent Wood."
  },
  {
    "name": "Aelun's Lake",
    "type": "Lake",
    "x": 331.01,
    "y": 450.6,
    "description": "A lake on the western side of the mountain pass.",
    "location": "Southwest of Velonar."
  },
  {
    "name": "Blasphemous Basin",
    "type": "Lake",
    "x": 256.18,
    "y": 412.95,
    "description": "A basin within the western desert.",
    "location": "Northwest of Velonar."
  },
  {
    "name": "Valley of Time",
    "type": "Valley",
    "x": 480.67,
    "y": 231.51,
    "description": "A long valley enclosed by mountain ridges.",
    "location": "Northern Erithael."
  },
  {
    "name": "Tripwater Marsh",
    "type": "Wetland",
    "x": 433.77,
    "y": 262.96,
    "description": "A marsh at the foot of the mountains.",
    "location": "Southwest of the Valley of Time."
  },
  {
    "name": "Palepetal Lake",
    "type": "Lake",
    "x": 535.7,
    "y": 691.63,
    "description": "A shallow lake whose surface is covered with white flower petals in spring. Its deepest point is about five feet.",
    "location": "North of the Damp Wood, beside Whitegrove on the current map."
  },
  {
    "name": "Damp Wood",
    "type": "Forest",
    "x": 522.78,
    "y": 728.87,
    "description": "A woodland south of Palepetal Lake.",
    "location": "Southwest of Whitegrove."
  },
  {
    "name": "Red-Eye Lake",
    "type": "Lake",
    "x": 621.16,
    "y": 765.28,
    "description": "A lake adjacent to the wetlands around Derithel.",
    "location": "Southeastern Erithael."
  },
  {
    "name": "Fengaze Bog",
    "type": "Wetland",
    "x": 627.83,
    "y": 793.63,
    "description": "A bog stretching south of Derithel.",
    "location": "Between Red-Eye Lake and the southern mountains."
  },
  {
    "name": "Cragspire Hills",
    "type": "Hill range",
    "x": 431.27,
    "y": 797.35,
    "description": "A hill range on the eastern side of Kul Morut.",
    "location": "North of Aurilon."
  },
  {
    "name": "Marblemere",
    "type": "Lake",
    "x": 389.79,
    "y": 753.28,
    "description": "A lake at the foot of the mountains.",
    "location": "North of Kul Morut."
  },
  {
    "name": "Emerald Shroud",
    "type": "Forest",
    "x": 433.15,
    "y": 854.66,
    "description": "A forest surrounding the lakes of Aurilon.",
    "location": "In the Eldrithar Kingdom."
  },
  {
    "name": "Aurel's Crown",
    "type": "Lake",
    "x": 394.59,
    "y": 844.31,
    "description": "The northern lake of Aurilon.",
    "location": "North of the city."
  },
  {
    "name": "Aurel's Veil",
    "type": "Lake",
    "x": 401.26,
    "y": 868.31,
    "description": "The southern lake of Aurilon.",
    "location": "South of the city."
  },
  {
    "name": "Aurel's Thread",
    "type": "River",
    "x": 399.38,
    "y": 818.25,
    "description": "A river running from the vicinity of Kul Morut into Aurel’s Crown.",
    "location": "North of Aurilon."
  },
  {
    "name": "Sungleam Steppe",
    "type": "Plain",
    "x": 465.66,
    "y": 834.8,
    "description": "An open expanse east of Aurilon and south of the Cragspire Hills.",
    "location": "Southern Erithael."
  },
  {
    "name": "Sparsewood Thicket",
    "type": "Forest",
    "x": 356.86,
    "y": 802.94,
    "description": "A lightly wooded area east of Twinbridge.",
    "location": "West of Kul Morut."
  },
  {
    "name": "Dalian Range",
    "type": "Hill range",
    "x": 749.36,
    "y": 680.46,
    "description": "A broad range of green hills surrounding the mountains of Thurnmyr’s Spine.",
    "location": "East of Wulden."
  },
  {
    "name": "Thurnmyr's Spine",
    "type": "Mountain range",
    "x": 810.64,
    "y": 718.73,
    "description": "A steep mountain ridge rising amid the Dalian Range.",
    "location": "East of Weeping Lake."
  },
  {
    "name": "Weeping Lake",
    "type": "Lake",
    "x": 763.12,
    "y": 704.46,
    "description": "A lake beside the northwestern end of Thurnmyr’s Spine.",
    "location": "East of Wulden."
  },
  {
    "name": "Basin of Giants",
    "type": "Lake",
    "x": 741.44,
    "y": 789.49,
    "description": "A large inland lake in the Dalian Range.",
    "location": "South of Weeping Lake."
  },
  {
    "name": "Brackenloch",
    "type": "Lake",
    "x": 213.24,
    "y": 586.53,
    "description": "A large western lake with Ront on its eastern shore.",
    "location": "West of the Skybreak Wall."
  },
  {
    "name": "Fogwater Murk",
    "type": "Wetland",
    "x": 224.29,
    "y": 512.88,
    "description": "A sprawling wetland northwest of Ront.",
    "location": "West of the mountains."
  },
  {
    "name": "Marshside Wood",
    "type": "Forest",
    "x": 299.74,
    "y": 538.32,
    "description": "Woodland between the Fogwater Murk and the mountains.",
    "location": "Northeast of Ront."
  },
  {
    "name": "Sculpted Flatlands",
    "type": "Plain",
    "x": 239.92,
    "y": 642.6,
    "description": "Open lowlands south of Ront.",
    "location": "Western Erithael."
  },
  {
    "name": "Riftborne River",
    "type": "River",
    "x": 274.52,
    "y": 554.26,
    "description": "A river running from the forests northeast of Ront into Brackenloch.",
    "location": "Western Erithael."
  },
  {
    "name": "Blistering Wastes",
    "type": "Plain",
    "x": 247.01,
    "y": 267.3,
    "description": "A broad arid expanse crossed by several rivers.",
    "location": "Northwestern Erithael."
  },
  {
    "name": "Barren Veins",
    "type": "Plain",
    "x": 331.84,
    "y": 213.51,
    "description": "A stretch of arid land threaded by river channels.",
    "location": "North of the Scorching Sands."
  },
  {
    "name": "Scorching Sands",
    "type": "Plain",
    "x": 307.66,
    "y": 326.88,
    "description": "A vast desert region south of the Barren Veins.",
    "location": "Western Erithael."
  },
  {
    "name": "Crystal Run",
    "type": "River",
    "x": 299.12,
    "y": 242.68,
    "description": "A watercourse flowing south from the northern mountains.",
    "location": "Across the Barren Veins."
  },
  {
    "name": "Blisterflow",
    "type": "River",
    "x": 326.84,
    "y": 241.44,
    "description": "A river system crossing the northwestern arid lands.",
    "location": "Across the Barren Veins."
  },
  {
    "name": "The Glimore Hills",
    "type": "Hill range",
    "description": "Ore-rich hills bordering the northern section of the Skybreak Wall, known for veins of gold, platinum, palladium and osmium.",
    "location": "Northern section of the Skybreak Wall; precise map position awaits confirmation."
  },
  {
    "name": "The Dragon's Pass",
    "type": "Landform",
    "description": "A natural stone bridge spanning a ravine over the Dragon’s Ichor, offering a route to Velonar without crossing the swamp.",
    "location": "Crosses the Dragon’s Ichor on the approach to Velonar; exact crossing awaits confirmation."
  }
];

const categoryGroups = [
  {name:"Mountains & hills", types:["Mountain range","Hill range"], color:"#a87638"},
  {name:"Rivers & lakes", types:["River","Lake"], color:"#327d9d"},
  {name:"Forests", types:["Forest"], color:"#467744"},
  {name:"Plains & valleys", types:["Plain","Valley"], color:"#b5a451"},
  {name:"Wetlands", types:["Wetland"], color:"#66734e"},
  {name:"Distinctive landforms", types:["Landform"], color:"#9b6151"}
];
const groupFor = place => categoryGroups.find(group => group.types.includes(place.type));
const geoHasPosition = place => Number.isFinite(place.x) && Number.isFinite(place.y);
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
const geographyMapKey = '<span><i class="key-swatch geo-marker-swatch"></i> Geographic landmark</span><span><i class="key-swatch geo-marker-swatch approximate"></i> Approximate location</span>';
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
svg.setAttribute("role","group");
svg.setAttribute("aria-label","Interactive atlas map of Erithael");

function showGeographyEntry(place) {
  selectedGeography = place;
  const mapped = geoHasPosition(place);
  detailContent.innerHTML = `<p class="panel-kicker">GEOGRAPHY · ${escapeHtml(place.type.toUpperCase())}</p>
    <h2>${escapeHtml(place.name)}</h2>
    <p>${escapeHtml(place.description)}</p>
    <div class="panel-note"><strong>Location</strong><p>${escapeHtml(place.location)}</p>
    ${!mapped ? "<strong>Map status</strong><p>Not yet pinned: precise location requires confirmation.</p>" :
      place.approximate ? "<strong>Map status</strong><p>Approximate position based on the geographical record.</p>" : ""}
    </div>`;
  geoLayer.querySelectorAll(".geography-pin").forEach(pin=>{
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
  mapped.forEach(place=>{
    const pin=document.createElementNS(NS,"g");
    pin.setAttribute("class","geography-pin"+(place.approximate?" approximate":"")+(place===selectedGeography?" selected":""));
    pin.setAttribute("transform",`translate(${place.x} ${place.y})`);
    pin.setAttribute("role","button");
    pin.setAttribute("tabindex","0");
    pin.setAttribute("aria-label",place.name+", "+place.type+(place.approximate?", approximate position":""));
    pin.setAttribute("aria-pressed",String(place===selectedGeography));
    pin.dataset.name=place.name;
    pin.style.setProperty("--geo-color",groupFor(place).color);
    pin.innerHTML=`<title>${escapeHtml(place.name)} — ${escapeHtml(place.type)}</title>
      <circle class="geo-hit" r="8"></circle>
      <circle class="geo-dot" r="4.4"></circle>
      <text class="geo-map-label" y="-9" text-anchor="middle">${escapeHtml(place.name)}</text>`;
    pin.addEventListener("click",()=>showGeographyEntry(place));
    pin.addEventListener("keydown",event=>{
      if(event.key==="Enter"||event.key===" "){event.preventDefault();showGeographyEntry(place);}
    });
    geoLayer.append(pin);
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
  if(geography){
    if(selectedGeography)showGeographyEntry(selectedGeography);
    else detailContent.innerHTML='<p class="panel-kicker">GEOGRAPHICAL LANDMARKS</p><h2>Geography of Erithael</h2><p>Explore the named mountains, hills, forests, plains, waterways and other notable landforms. Select a marker or a name in the register.</p><div class="panel-note"><strong>Map positions</strong><p>Markers identify representative locations. Approximate sites are outlined; sites awaiting a precise location appear in the register only.</p></div>';
    renderGeography();
  }else detailContent.innerHTML=previousPoliticalEntry;
  resetMap();
}
document.getElementById("geographyMode").addEventListener("click",()=>setAtlasMode("geography"));
document.getElementById("politicalMode").addEventListener("click",()=>setAtlasMode("political"));
document.getElementById("geographyFilter").addEventListener("change",event=>{categoryFilter=event.target.value;renderGeography();});
document.getElementById("geographySearch").addEventListener("input",renderGeography);
renderGeography();
