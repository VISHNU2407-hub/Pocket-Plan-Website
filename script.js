const html = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const shareBtn = document.getElementById("shareBtn");
const wishlistBtn = document.getElementById("wishlistBtn");
const wishlistIcon = document.getElementById("wishlistIcon");
const wishlistText = document.getElementById("wishlistText");
const installBtn = document.getElementById("installBtn");
const toast = document.getElementById("toast");

let toastTimer = null;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// Theme toggle (persisted)
function applyTheme(mode) {
  const isDark = mode === "dark";
  html.classList.toggle("dark", isDark);
  themeIcon.textContent = isDark ? "☀️" : "🌙";
}

const savedTheme = localStorage.getItem("pocketplan_site_theme");
if (savedTheme) {
  applyTheme(savedTheme);
} else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
  applyTheme("dark");
}

themeToggle?.addEventListener("click", () => {
  const next = html.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem("pocketplan_site_theme", next);
  applyTheme(next);
});

// Bookmark / Save toggle
function applySaved(saved) {
  wishlistIcon.textContent = saved ? "♥" : "♡";
  wishlistText.textContent = saved ? "Saved" : "Save";
}

applySaved(localStorage.getItem("pocketplan_saved") === "1");
wishlistBtn?.addEventListener("click", () => {
  const next = localStorage.getItem("pocketplan_saved") !== "1";
  localStorage.setItem("pocketplan_saved", next ? "1" : "0");
  applySaved(next);
  showToast(next ? "Saved to your list." : "Removed from saved.");
});

// Share button
shareBtn?.addEventListener("click", async () => {
  const shareData = {
    title: "PocketPlan — AI Task Manager",
    text: "Check out PocketPlan: AI image-to-task scanner, interactive 4×4 Android widgets, and offline My Collection.",
    url: window.location.href,
  };
  if (navigator.share) {
    try {
      await navigator.share(shareData);
      return;
    } catch {
      // user cancelled
    }
  }
  try {
    await navigator.clipboard.writeText(window.location.href);
    showToast("Link copied to clipboard!");
  } catch {
    showToast("Share URL: " + window.location.href);
  }
});

// Download feedback
installBtn?.addEventListener("click", () => {
  showToast("Downloading PocketPlan.apk...");
});
