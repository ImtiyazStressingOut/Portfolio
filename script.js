document.addEventListener("DOMContentLoaded", () => {
  // Screen 1 -> Screen 2
  const warningScreen = document.getElementById("warning-screen");
  const portfolioShell = document.getElementById("portfolio-shell");
  const enterLeftBtn = document.getElementById("enter-left-btn");
  const enterRightBtn = document.getElementById("enter-right-btn");

  function proceedToPortfolio() {
    warningScreen.classList.add("is-gone");
    portfolioShell.classList.remove("is-locked");
    setTimeout(() => {
      warningScreen.classList.add("hidden");
    }, 320);
  }

  enterLeftBtn.addEventListener("click", proceedToPortfolio);
  enterRightBtn.addEventListener("click", proceedToPortfolio);

  // Crash overlay
  const crashScreen = document.getElementById("crash-screen");
  const recoverBtn = document.getElementById("recover-btn");
  recoverBtn.addEventListener("click", () => {
    crashScreen.classList.add("hidden");
  });

  // 4-Stage "Make Website Better Meter"
  let clicks = 0;
  let pct = 20;

  const betterPct = document.getElementById("better-pct");
  const betterFill = document.getElementById("better-fill");
  const betterNote = document.getElementById("better-note");
  const makeBetterBtn = document.getElementById("make-better-btn");
  const resetMeterBtn = document.getElementById("reset-meter-btn");
  const chaosZone = document.getElementById("chaos-zone");

  const messyView = document.getElementById("messy-view");
  const newPurpleLayout = document.getElementById("new-purple-layout");
  const revertMessyBtn = document.getElementById("revert-messy-btn");

  function ensureRandomButton() {
    if (document.getElementById("spawned-random-btn")) return;

    const btn = document.createElement("button");
    btn.id = "spawned-random-btn";
    btn.type = "button";
    btn.className = "spawned-random-btn";
    btn.textContent = "random button: SHOUT PROJECT TITLES";
    btn.addEventListener("click", () => {
      document.body.classList.toggle("titles-shout");
    });
    chaosZone.appendChild(btn);
  }

  function ensureCrashButton() {
    if (document.getElementById("spawned-crash-btn")) return;

    const btn = document.createElement("button");
    btn.id = "spawned-crash-btn";
    btn.type = "button";
    btn.className = "spawned-crash-btn";
    btn.textContent = "[ CRASH WEBSITE COMPLETELY ]";
    btn.addEventListener("click", () => {
      crashScreen.classList.remove("hidden");
    });
    chaosZone.appendChild(btn);
  }

  function setNewPurpleShowcase(enabled) {
    messyView.classList.toggle("hidden", enabled);
    newPurpleLayout.classList.toggle("hidden", !enabled);
    if (enabled) {
      document.body.classList.add("theme-soft-purple");
    } else {
      document.body.classList.remove("theme-soft-purple", "theme-dark-purple-showcase");
    }
  }

  function renderMeter() {
    if (clicks === 0) {
      pct = 20;
      setNewPurpleShowcase(false);
      betterNote.textContent = "Starting state: clean enough, slightly messy, actually works.";
    } else if (clicks === 1) {
      pct = 45;
      setNewPurpleShowcase(false);
      betterNote.textContent = "1st click: 'can we make it slightly better?'";
    } else if (clicks === 2) {
      pct = 70;
      setNewPurpleShowcase(false);
      ensureRandomButton();
      betterNote.textContent = "2nd click: a random button appeared out of nowhere.";
    } else if (clicks === 3) {
      pct = 90;
      setNewPurpleShowcase(false);
      ensureRandomButton();
      ensureCrashButton();
      betterNote.textContent = "3rd click: crash button spawned. dare you?";
    } else {
      pct = 100;
      ensureRandomButton();
      ensureCrashButton();
      setNewPurpleShowcase(true);
      betterNote.textContent = "4th click: 100% — new purple & white layout unlocked!";
    }

    betterPct.textContent = `${pct}%`;
    betterFill.style.width = `${pct}%`;
  }

  makeBetterBtn.addEventListener("click", () => {
    clicks = Math.min(4, clicks + 1);
    renderMeter();
  });

  function resetAllMeter() {
    clicks = 0;
    chaosZone.innerHTML = "";
    crashScreen.classList.add("hidden");
    document.body.classList.remove("titles-shout");
    renderMeter();
  }

  resetMeterBtn.addEventListener("click", resetAllMeter);
  revertMessyBtn.addEventListener("click", resetAllMeter);

  // Soft / Dark purple toggle + Copy email
  const toggleToneBtn = document.getElementById("toggle-purple-tone-btn");
  toggleToneBtn.addEventListener("click", () => {
    document.body.classList.toggle("theme-soft-purple");
    document.body.classList.toggle("theme-dark-purple-showcase");
  });

  const copyEmailBtn = document.getElementById("copy-email-btn");
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("imtiyaz@example.com");
      const old = copyEmailBtn.textContent;
      copyEmailBtn.textContent = "Copied!";
      setTimeout(() => {
        copyEmailBtn.textContent = old;
      }, 1400);
    } catch {
      copyEmailBtn.textContent = "imtiyaz@example.com";
    }
  });

  // Subview tabs inside new look
  const subviewTabs = document.querySelectorAll(".subview-tab");
  const subviewPanels = {
    projects: document.getElementById("subview-projects"),
    notes: document.getElementById("subview-notes"),
    playground: document.getElementById("subview-playground"),
  };

  subviewTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.subview;
      subviewTabs.forEach((t) => t.classList.remove("is-current"));
      tab.classList.add("is-current");

      Object.entries(subviewPanels).forEach(([key, panel]) => {
        panel.classList.toggle("hidden", key !== target);
      });
    });
  });

  // Search + Category Filter + Sort
  const searchInput = document.getElementById("project-search");
  const chipButtons = document.querySelectorAll(".chip-btn");
  const sortSelect = document.getElementById("project-sort");
  const showcaseGrid = document.getElementById("showcase-cards");
  const showcaseCards = Array.from(document.querySelectorAll(".showcase-card"));
  const initialOrder = [...showcaseCards];
  let activeCat = "all";

  function applyFiltersAndSort() {
    const query = searchInput.value.trim().toLowerCase();

    showcaseCards.forEach((card) => {
      const catMatch = activeCat === "all" || card.dataset.category === activeCat;
      const textMatch = !query || card.textContent.toLowerCase().includes(query);
      card.classList.toggle("is-filtered-out", !(catMatch && textMatch));
    });

    const mode = sortSelect.value;
    let ordered = [...initialOrder];
    if (mode === "az") {
      ordered.sort((a, b) => a.dataset.title.localeCompare(b.dataset.title));
    } else if (mode === "tags") {
      ordered.sort(
        (a, b) =>
          b.querySelectorAll(".mini-tags span").length -
          a.querySelectorAll(".mini-tags span").length
      );
    }
    ordered.forEach((card) => showcaseGrid.appendChild(card));
  }

  chipButtons.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeCat = chip.dataset.filter;
      chipButtons.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      applyFiltersAndSort();
    });
  });

  searchInput.addEventListener("input", applyFiltersAndSort);
  sortSelect.addEventListener("change", applyFiltersAndSort);

  // Star / Save Counter
  const savedBadge = document.getElementById("saved-counter-badge");
  const savedSet = new Set();

  document.querySelectorAll(".save-star-btn").forEach((starBtn) => {
    starBtn.addEventListener("click", () => {
      const card = starBtn.closest(".showcase-card");
      if (!card) return;
      const id = card.dataset.id;

      if (savedSet.has(id)) {
        savedSet.delete(id);
        starBtn.classList.remove("is-saved");
        starBtn.setAttribute("aria-pressed", "false");
        starBtn.innerHTML = "☆";
      } else {
        savedSet.add(id);
        starBtn.classList.add("is-saved");
        starBtn.setAttribute("aria-pressed", "true");
        starBtn.innerHTML = "★";
      }
      savedBadge.textContent = `Saved: ${savedSet.size}`;
    });
  });

  // Project Detail Modal
  const modal = document.getElementById("project-modal");
  const closeModalBtn = document.getElementById("close-modal-btn");

  document.querySelectorAll(".inspect-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".showcase-card");
      if (!card) return;

      document.getElementById("modal-category").textContent = card.dataset.category.toUpperCase();
      document.getElementById("modal-title").textContent = card.dataset.title;
      document.getElementById("modal-stack").textContent = `Stack: ${card.dataset.stack}`;
      document.getElementById("modal-summary").textContent = card.dataset.summary;
      document.getElementById("modal-notes").textContent = `Build note: ${card.dataset.notes}`;
      document.getElementById("modal-repo-link").href = card.dataset.link;

      modal.classList.remove("hidden");
    });
  });

  closeModalBtn.addEventListener("click", () => modal.classList.add("hidden"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });

  // Tab 3: Extra Request & Coffee Counter
  let reqCount = 0;
  let coffeeCount = 1;
  const reqEl = document.getElementById("extra-req-count");
  const coffeeEl = document.getElementById("extra-coffee-count");
  const statusEl = document.getElementById("playground-status");

  document.getElementById("add-req-btn").addEventListener("click", () => {
    reqCount += 1;
    reqEl.textContent = String(reqCount);
    statusEl.textContent =
      reqCount >= 5
        ? "Status: Stakeholder now wants blockchain-powered dark mode inside a purple card."
        : `Status: ${reqCount} extra request(s) logged. Still compiling somehow.`;
  });

  document.getElementById("add-coffee-btn").addEventListener("click", () => {
    coffeeCount += 1;
    coffeeEl.textContent = String(coffeeCount);
    statusEl.textContent = "Status: Coffee refilled. Typing speed temporarily doubled.";
  });

  document.getElementById("reset-playground-btn").addEventListener("click", () => {
    reqCount = 0;
    coffeeCount = 1;
    reqEl.textContent = "0";
    coffeeEl.textContent = "1";
    statusEl.textContent = "Status: Surprisingly calm for a website that already transformed once.";
  });

  renderMeter();
});
