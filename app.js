const STORAGE_KEY = "quest51-day1";

const checkboxes = [...document.querySelectorAll('.quest input[type="checkbox"]')];
const xpEl = document.getElementById("xp");
const completedEl = document.getElementById("completed");
const rewardButton = document.getElementById("reward-button");
const rewardResult = document.getElementById("reward-result");
const reflection = document.getElementById("reflection");
const saveStatus = document.getElementById("save-status");

const rewards = [
  "🎧 Music break: nikmati playlist favoritmu.",
  "🍪 Little treat: ambil camilan kesukaan.",
  "🎮 Game break: main sebentar.",
  "🎬 Mini cinema: pilih satu video menarik.",
  "💭 Crush corner: waktu singkat untuk fangirling.",
  "📚 Curiosity break: baca sesuatu yang bikin penasaran.",
  "☁️ Slow break: istirahat tanpa tugas."
];

function updateDashboard() {
  const completed = checkboxes.filter(box => box.checked).length;
  const totalXP = checkboxes.reduce((sum, box) => sum + (box.checked ? Number(box.dataset.xp) : 0), 0);
  const percent = Math.round((completed / checkboxes.length) * 100);

  xpEl.textContent = totalXP;
  completedEl.textContent = `${completed}/${checkboxes.length}`;
  document.getElementById("day-percent").textContent = `${percent}%`;
  document.querySelector(".day-progress").style.background =
    `conic-gradient(#248dc9 ${percent * 3.6}deg, white 0deg)`;
  rewardButton.disabled = completed !== checkboxes.length;
  saveState();
}

function saveState() {
  const state = {
    checks: checkboxes.map(box => box.checked),
    reflection: reflection.value,
    reward: rewardResult.textContent
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return;
  const state = JSON.parse(saved);
  checkboxes.forEach((box, index) => box.checked = Boolean(state.checks[index]));
  reflection.value = state.reflection || "";
  rewardResult.textContent = state.reward || "";
  updateDashboard();
}

checkboxes.forEach(box => box.addEventListener("change", updateDashboard));

rewardButton.addEventListener("click", () => {
  const reward = rewards[Math.floor(Math.random() * rewards.length)];
  rewardResult.textContent = reward;
  saveState();
});

document.getElementById("save-note").addEventListener("click", () => {
  saveState();
  saveStatus.textContent = "Tersimpan ✓";
  setTimeout(() => saveStatus.textContent = "", 1800);
});

reflection.addEventListener("input", saveState);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(error => {
      console.log("Service worker belum aktif:", error);
    });
  });
}

loadState();
updateDashboard();
