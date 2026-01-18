// State
const selected = new Set();
const MAX_SELECTION = 80;

// Init Grid
const grid = document.getElementById("number-grid");
for (let i = 0; i < 100; i++) {
  const num = i.toString().padStart(2, "0");
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `number-btn w-full aspect-square rounded-lg flex items-center justify-center text-sm sm:text-lg font-bold bg-gray-800/50 text-gray-400 border border-gray-700/50`;
  btn.textContent = num;
  btn.onclick = () => toggleNumber(num, btn);
  btn.dataset.number = num;
  grid.appendChild(btn);
}

updateUI();

function toggleNumber(num, btn) {
  if (selected.has(num)) {
    selected.delete(num);
    btn.classList.remove("selected");
  } else {
    if (selected.size >= MAX_SELECTION) {
      // Visual shake feedback could go here
      return;
    }
    selected.add(num);
    btn.classList.add("selected");
  }
  updateUI();
}

function updateUI() {
  const count = selected.size;
  const counter = document.getElementById("counter");
  const progress = document.getElementById("progress-bar");
  const btn = document.getElementById("submit-btn");

  counter.textContent = count;

  // Calculate progress percentage
  const percentage = (count / MAX_SELECTION) * 100;
  progress.style.width = `${percentage}%`;

  // Enable/Disable Button
  if (count === MAX_SELECTION) {
    btn.disabled = false;
    btn.classList.remove(
      "cursor-not-allowed",
      "bg-gradient-to-r",
      "from-gray-800",
      "to-gray-700",
      "text-gray-500",
    );
    btn.classList.add(
      "cursor-pointer",
      "bg-gradient-to-r",
      "from-violet-600",
      "to-fuchsia-600",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-fuchsia-500/20",
    );
  } else {
    btn.disabled = true;
    btn.classList.add(
      "cursor-not-allowed",
      "bg-gradient-to-r",
      "from-gray-800",
      "to-gray-700",
      "text-gray-500",
    );
    btn.classList.remove(
      "cursor-pointer",
      "bg-gradient-to-r",
      "from-violet-600",
      "to-fuchsia-600",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-fuchsia-500/20",
    );
  }

  // Hide error if valid
  if (count === MAX_SELECTION) {
    document.getElementById("error-msg").classList.add("hidden");
  }
}

function selectAll() {
  clearAll();
  // Randomly select 80 numbers
  const all = Array.from({ length: 100 }, (_, i) =>
    i.toString().padStart(2, "0"),
  );

  // Fisher-Yates Shuffle
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }

  const picks = all.slice(0, 80);
  picks.forEach((num) => {
    const btn = document.querySelector(`button[data-number="${num}"]`);
    if (btn) {
      selected.add(num);
      btn.classList.add("selected");
    }
  });
  updateUI();
}

function clearAll() {
  selected.clear();
  document
    .querySelectorAll(".number-btn")
    .forEach((btn) => btn.classList.remove("selected"));
  // Hide results
  document.getElementById("results").classList.add("hidden");
  updateUI();
}

function generateCombinations() {
  if (selected.size !== 80) {
    const errDiv = document.getElementById("error-msg");
    errDiv.textContent = `Você deve selecionar exatamente 80 números. Você selecionou ${selected.size}.`;
    errDiv.classList.remove("hidden");
    return;
  }

  // Client-side Logic (Replacing the PHP 'work' function)
  const selectedNumbers = Array.from(selected);
  const games = [];

  for (let i = 0; i < 5; i++) {
    // Default pool is the 80 selected numbers
    let pool = [...selectedNumbers];

    // Shuffle pool
    for (let j = pool.length - 1; j > 0; j--) {
      const k = Math.floor(Math.random() * (j + 1));
      [pool[j], pool[k]] = [pool[k], pool[j]];
    }

    // Pick first 50
    let game = pool.slice(0, 50);

    // Sort for display (String sort works for "00"-"99")
    game.sort();

    games.push(game);
  }

  renderResults(games);
}

function renderResults(games) {
  const container = document.getElementById("games-container");
  container.innerHTML = ""; // Clear previous

  games.forEach((game, index) => {
    const gameStr = game.join(",");

    // HTML Template for a single game card
    const cardHTML = `
              <div class="glass-panel rounded-xl p-6 relative overflow-hidden group hover:bg-white/5 transition-colors animate-fade-in" style="animation-delay: ${index * 100}ms">
                  <div class="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div class="flex flex-col md:flex-row items-center justify-between mb-4">
                      <h3 class="text-xl font-bold text-emerald-300">Jogo #${index + 1}</h3>
                      <span class="bg-emerald-900/40 text-emerald-300 px-3 py-1 rounded-full text-xs font-mono border border-emerald-500/20">50 Números</span>
                  </div>
                  <div class="flex flex-wrap gap-2 justify-center md:justify-start">
                      ${game
                        .map(
                          (num) => `
                          <span class="w-8 h-8 flex items-center justify-center rounded-full bg-black/40 border border-white/10 text-sm font-mono text-gray-300 hover:border-emerald-500/50 hover:text-emerald-300 transition-colors">
                              ${num}
                          </span>
                      `,
                        )
                        .join("")}
                  </div>
                  <div class="mt-4 pt-4 border-t border-white/5 flex justify-end">
                      <button onclick="copyToClipboard('${gameStr}')" class="text-xs text-gray-500 hover:text-white flex items-center transition-colors">
                          <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path></svg>
                          Copiar CSV
                      </button>
                  </div>
              </div>
          `;
    container.insertAdjacentHTML("beforeend", cardHTML);
  });

  // Show results section
  const resultsSection = document.getElementById("results");
  resultsSection.classList.remove("hidden");

  // Scroll to results
  resultsSection.scrollIntoView({ behavior: "smooth" });
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    // Simple alert or toast could work. Let's make a custom toast approach if we were fancy, but alert is fine as per original.
    // Or better, let's just log it or change the button text momentarily.
    // Keeping original Alert to be safe.
    alert("Copiado para a área de transferência!");
  });
}
