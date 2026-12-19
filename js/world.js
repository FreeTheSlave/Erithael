/*
  THE WORLD OF ERITHAEL — interactive political map
  Territory outlines are first-pass interpretations of the red and blue marks.
  Replace working labels and refine path geometry as the political map is confirmed.
*/

const territoryData = {
  "kingdom-northeast": {
    name: "Northeastern Kingdom",
    type: "Kingdom",
    status: "Working label",
    description: "A northeastern realm whose provisional frontier follows the northern mountain crest, the western mountain spur, the eastern coast, and the southern woodland and river transition.",
    capital: "Not yet established",
    ruler: "Not yet established",
    notes: "Name, capital, ruler, settlements, and political details await confirmation."
  },
  "kingdom-west-central": {
    name: "West-Central Kingdom",
    type: "Kingdom",
    status: "Working label",
    description: "A west-central inland realm whose provisional borders skirt the northern foothills, follow the western mountain front, and turn along the local stream and woodland margin.",
    capital: "Not yet established",
    ruler: "Not yet established",
    notes: "Name, capital, ruler, settlements, and political details await confirmation."
  },
  "kingdom-central": {
    name: "Central Kingdom",
    type: "Kingdom",
    status: "Working label",
    description: "A small central river-valley realm. Its provisional limits follow stream branches and low ridges, with unclaimed ground left between neighbouring territories.",
    capital: "Not yet established",
    ruler: "Not yet established",
    notes: "Name, capital, ruler, settlements, and political details await confirmation."
  },
  "kingdom-southeast": {
    name: "Southeastern Kingdom",
    type: "Kingdom",
    status: "Working label",
    description: "A southeastern realm whose northern frontier follows the forest edge, whose eastern frontier follows river bends and woodland, and whose southern and southwestern limits follow the long mountain wall.",
    capital: "Not yet established",
    ruler: "Not yet established",
    notes: "Name, capital, ruler, settlements, and political details await confirmation."
  },
  "kingdom-southwest": {
    name: "Southwestern Kingdom",
    type: "Kingdom",
    status: "Working label",
    description: "A southwestern realm whose northwest frontier follows the mountain-front foothills, whose northeast edge respects the great river and mountain barrier, and whose southern edge follows the coast.",
    capital: "Not yet established",
    ruler: "Not yet established",
    notes: "Name, capital, ruler, settlements, and political details await confirmation."
  },
  "free-city-northwest": {
    name: "Northwestern Free City",
    type: "Free City",
    status: "Working label",
    description: "An independent city and its immediate territory, marked in blue on the reference map.",
    capital: "The city itself",
    ruler: "Not yet established",
    notes: "Official name and governing body await confirmation."
  },
  "free-city-west": {
    name: "Western Free City",
    type: "Free City",
    status: "Working label",
    description: "An independent city and its immediate territory, marked in blue on the reference map.",
    capital: "The city itself",
    ruler: "Not yet established",
    notes: "Official name and governing body await confirmation."
  },
  "free-city-southwest": {
    name: "Southwestern Free City",
    type: "Free City",
    status: "Working label",
    description: "An independent city and its immediate territory, marked in blue near the southwestern highlands.",
    capital: "The city itself",
    ruler: "Not yet established",
    notes: "Official name and governing body await confirmation."
  },
  "free-city-east": {
    name: "Eastern Free City",
    type: "Free City",
    status: "Working label",
    description: "An independent city and its immediate territory, marked in blue in the eastern interior.",
    capital: "The city itself",
    ruler: "Not yet established",
    notes: "Official name and governing body await confirmation."
  }
};

// Confirmed settlement coordinates should be added here later.
// Coordinates use the 938 x 931 SVG viewBox, not screen pixels.
// Example: { name: "Velonar", x: 420, y: 530, type: "City" }
const landmarks = [];

const settlements = [
  "Velonar", "Paravel", "Luminar", "Athmyr", "Deephaven", "Whitegrove",
  "Everlight", "Derithel", "Atrical", "Garn's Hill", "Greylake", "Ront",
  "Kul Morut", "Twinbridge", "Aurilon", "Goldshore"
];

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
    <h2>${item.name}</h2>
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

function renderLandmarks() {
  const layer = document.getElementById("landmarkLayer");
  layer.innerHTML = "";
  landmarks.forEach(place => {
    const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    group.setAttribute("class", "landmark-pin");
    group.setAttribute("transform", `translate(${place.x} ${place.y})`);
    group.innerHTML = `<circle r="7"></circle><text x="11" y="4">${place.name}</text>`;
    group.addEventListener("click", () => {
      detailContent.innerHTML = `<p class="panel-kicker">${place.type || "LANDMARK"}</p><h2>${place.name}</h2><p>Entry awaiting public-facing description.</p>`;
    });
    layer.appendChild(group);
  });
}
renderLandmarks();

const settlementList = document.getElementById("settlementList");
settlements.forEach(name => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = name;
  button.title = "Settlement position not yet confirmed on the map";
  button.addEventListener("click", () => {
    detailContent.innerHTML = `<p class="panel-kicker">SETTLEMENT REGISTER</p><h2>${name}</h2><p>This settlement is in the world register. Its map position and political affiliation have not yet been assigned in this draft.</p>`;
  });
  settlementList.appendChild(button);
});

renderTransform();
