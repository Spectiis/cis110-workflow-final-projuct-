const records = {
  cerastes: {
    name: "CERASTES",
    category: "FREEBLADE — OATHBOUND",
    role: "FREEBLADE // WALKER CLASS 01",
    callsign: "THE OATHKEEPER",
    description: "A towering engine of war, Cerastes holds the eastern causeway while the evacuees escape. Its reactor burns bright; its pilot's vow burns brighter. In the thick of the Greyfall fighting, the Freeblade is the shield behind which a world still stands."
  },
  nyx: {
    name: "NYX VEYRA",
    category: "OFFICIO ASSASSINORUM — THE VEILED HAND",
    role: "VINDICARE // EXECUTOR CLASS 02",
    callsign: "THE LAST WITNESS",
    description: "Veyra watches the command spire from beyond the reach of its sentries. There is one target, one round in the chamber, and no margin for error. When the signal comes, the war will change before the alarm sounds."
  },
  mordane: {
    name: "MORDANE",
    category: "WARLORD — KNIGHT COMMANDER",
    role: "WARLORD // WALKER CLASS 03",
    callsign: "THE ASHEN LANCE",
    description: "Where Cerastes is a wall, Mordane is the breach. This Warlord moves through the wreckage at impossible speed, taking the fight directly to the enemy. Its pilot has never broken a charge—and has never needed to."
  },
  seraphine: {
    name: "SERAPHINE KORV",
    category: "OFFICIO ASSASSINORUM — THE VEILED HAND",
    role: "EVERSOR // EXECUTOR CLASS 04",
    callsign: "THE FINAL MEASURE",
    description: "Korv is deployed when subtlety has run its course. Behind the sealed helm is an operative held in check by training, ritual, and a single unbreakable directive. Her presence means the order has been given—and the reckoning has begun."
  },
  "personal-photo-1": {
    name: "WH40K 1",
    category: "MY PHOTOS — AI-GENERATED RECORD",
    role: "PERSONAL // IMAGE SLOT 01",
    callsign: "YOUR ARCHIVE",
    description: "An AI-generated Warhammer 40,000 battle scene."
  },
  "personal-photo-2": {
    name: "WH40K 2",
    category: "MY PHOTOS — AI-GENERATED RECORD",
    role: "PERSONAL // IMAGE SLOT 02",
    callsign: "YOUR ARCHIVE",
    description: "A second AI-generated Warhammer 40,000 battle scene."
  },
  "reaver-titan": {
    name: "REAVER TITAN",
    category: "OTHER TITANS — WAR ENGINE",
    role: "GOD ENGINE // CLASS 05",
    callsign: "THE BREAKER",
    description: "A Reaver-class Titan is a fast, aggressive war engine optimized for shock assault and close-range firepower."
  },
  "warlord-titan": {
    name: "WARLORD TITAN",
    category: "OTHER TITANS — WAR ENGINE",
    role: "GOD ENGINE // CLASS 06",
    callsign: "THE BATTLE STANDARD",
    description: "A Warlord-class Titan is a dominant command and fire-support platform, able to reshape an entire battlefield."
  }
};

const cards = [...document.querySelectorAll(".dossier-card")];
const filterButtons = [...document.querySelectorAll(".filter-button")];
const searchInput = document.querySelector("#archive-search");
const resultsMessage = document.querySelector("#results-message");
const emptyState = document.querySelector("#empty-state");
let activeFilter = "all";

function filterRecords() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  cards.forEach((card) => {
    const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
    const matchesQuery = !query || card.dataset.search.includes(query);
    card.hidden = !(matchesCategory && matchesQuery);
    if (!card.hidden) visibleCount += 1;
  });

  emptyState.hidden = visibleCount > 0;
  resultsMessage.textContent = query ? `${visibleCount} ${visibleCount === 1 ? "record" : "records"} found` : "";
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      const selected = filterButton === button;
      filterButton.classList.toggle("is-active", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    });
    filterRecords();
  });
});
searchInput.addEventListener("input", filterRecords);

const dialog = document.querySelector("#dossier-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogCategory = document.querySelector("#dialog-category");
const dialogRole = document.querySelector("#dialog-role");
const dialogCallsign = document.querySelector("#dialog-callsign");
const dialogCopy = document.querySelector("#dialog-copy");

document.querySelectorAll("[data-dossier]").forEach((button) => {
  button.addEventListener("click", () => {
    const record = records[button.dataset.dossier];
    if (!record) return;
    dialogTitle.textContent = record.name;
    dialogCategory.textContent = record.category;
    dialogRole.textContent = record.role;
    dialogCallsign.textContent = record.callsign;
    dialogCopy.textContent = record.description;
    dialog.showModal();
  });
});
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  navigation.classList.toggle("is-open", isOpen);
});
navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  });
});

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    searchInput.value = "";
    filterRecords();
    searchInput.blur();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName) && !dialog.open) {
    event.preventDefault();
    searchInput.focus();
  }
});

const objectiveRows = [...document.querySelectorAll(".objective-row")];
const advanceButton = document.querySelector("#advance-campaign");
const progressValue = document.querySelector("#progress-value");
const progressBar = document.querySelector("#progress-bar");
const campaignNote = document.querySelector("#campaign-note");
const storageKey = "iron-veil-secured-objectives";

function loadObjectives() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved) && saved.length === objectiveRows.length && saved.every((value) => typeof value === "boolean")) return saved;
  } catch (error) {
    console.warn("Campaign progress could not be loaded from local storage.", error);
  }
  return objectiveRows.map(() => true);
}

let securedObjectives = loadObjectives();

function renderObjectives() {
  let completedCount = 0;
  objectiveRows.forEach((row, index) => {
    const secured = securedObjectives[index];
    if (secured) completedCount += 1;
    row.classList.toggle("is-secured", secured);
    row.querySelector(".objective-status").textContent = secured ? "SECURED" : "PENDING";
  });
  progressValue.textContent = `${completedCount} / ${objectiveRows.length}`;
  progressBar.style.width = `${(completedCount / objectiveRows.length) * 100}%`;
  campaignNote.textContent = completedCount === objectiveRows.length
    ? "All objectives secured. The world endures."
    : `${objectiveRows.length - completedCount} objective${objectiveRows.length - completedCount === 1 ? "" : "s"} remain. The campaign continues.`;
  advanceButton.innerHTML = completedCount === objectiveRows.length
    ? 'Reset campaign objectives <span aria-hidden="true">↻</span>'
    : 'Secure next objective <span aria-hidden="true">↗</span>';
}

advanceButton.addEventListener("click", () => {
  const nextObjective = securedObjectives.indexOf(false);
  if (nextObjective === -1) securedObjectives = objectiveRows.map(() => false);
  else securedObjectives[nextObjective] = true;

  try {
    localStorage.setItem(storageKey, JSON.stringify(securedObjectives));
  } catch (error) {
    console.warn("Campaign progress could not be saved to local storage.", error);
  }
  renderObjectives();
});

renderObjectives();
