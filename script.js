console.log("script is running");

/* CONFIG */
const CONFIG = {
  sunrise: "06:25",   
  sunset: "18:30",
};

const DAYS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

/* STATE  */
let format = "24";  

/* GET HTML ELEMENTS */
const timeEl  = document.getElementById("time");
const ampmEl  = document.getElementById("ampm");
const dateEl  = document.getElementById("date");
const sunEl   = document.getElementById("sun");
const buttons = document.querySelectorAll(".segmented button");
const themeBtn = document.getElementById("themeBtn");
const root = document.documentElement;   // the <html> element

/*HELPERS*/
const pad = (n) => String(n).padStart(2, "0");

function daylightLength() {
  const toMinutes = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const diff = toMinutes(CONFIG.sunset) - toMinutes(CONFIG.sunrise);
  return `${Math.floor(diff / 60)}h ${pad(diff % 60)}m`;
}

/*runs every second */
function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  let suffix = "";
  if (format === "12") {
    suffix = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
  }

  timeEl.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  ampmEl.textContent = suffix;

  dateEl.textContent =
    `${DAYS[now.getDay()]}, ${MONTHS[now.getMonth()]} ${now.getDate()} ${now.getFullYear()}`;

  sunEl.textContent = `Sun ☀️ : ${CONFIG.sunrise} - ${CONFIG.sunset} (${daylightLength()})`;
}

/*  12h / 24h TOGGLE  */
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    format = btn.dataset.format;
    buttons.forEach((b) => b.classList.toggle("active", b === btn));
    updateClock();
  });
});

/* LIGHT / DARK TOGGLE */
function isDark() {
  if (root.dataset.theme) return root.dataset.theme === "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function renderThemeBtn() {
  themeBtn.textContent = isDark() ? "☀️ Light" : "🌙 Dark";
}

themeBtn.addEventListener("click", () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  renderThemeBtn();
});

/*START  */
renderThemeBtn();
updateClock();
setInterval(updateClock, 1000);