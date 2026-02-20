let workTime = 25 * 60;
let shortBreak = 5 * 60;
let longBreak = 30 * 60;

let time = workTime;
let interval;
let currentMode = "work";

function updateDisplay() {
  let minutes = Math.floor(time / 60);
  let seconds = time % 60;

  let m1 = Math.floor(minutes / 10);
  let m2 = minutes % 10;
  let s1 = Math.floor(seconds / 10);
  let s2 = seconds % 10;

  setDigit("min1", m1);
  setDigit("min2", m2);
  setDigit("sec1", s1);
  setDigit("sec2", s2);
}

function setDigit(id, number) {
  const el = document.getElementById(id);
  if (el.innerText != number) {
    el.classList.add("flip");
    setTimeout(() => {
      el.innerText = number;
      el.classList.remove("flip");
    }, 300);
  }
}

function startTimer() {
  if (interval) return;

  interval = setInterval(() => {
    if (time > 0) {
      time--;
      updateDisplay();
    } else {
      clearInterval(interval);
      interval = null;
      alert("Session Finished!");
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(interval);
  interval = null;
  setMode(currentMode);
}

function setMode(mode) {
  currentMode = mode;
  clearInterval(interval);
  interval = null;

  if (mode === "work") time = workTime;
  if (mode === "short") time = shortBreak;
  if (mode === "long") time = longBreak;

  updateDisplay();
}

/* Background Upload + Auto Theme Color */

document.getElementById("bgUpload").addEventListener("change", function(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(event) {
    document.body.style.backgroundImage = `url(${event.target.result})`;
    autoTheme();
  }
  reader.readAsDataURL(file);
});
function loadSpotify() {
  const link = document.getElementById("spotifyLink").value;

  if (!link.includes("spotify.com")) {
    alert("Enter valid Spotify link");
    return;
  }

  const embedLink = link.replace("open.spotify.com/", "open.spotify.com/embed/");

  document.getElementById("spotifyPlayer").innerHTML =
    `<iframe style="border-radius:12px"
      src="${embedLink}"
      width="100%"
      height="152"
      frameBorder="0"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy">
    </iframe>`;
}

function autoTheme() {
  const randomColor = "#" + Math.floor(Math.random()*16777215).toString(16);
  document.documentElement.style.setProperty('--primary', randomColor);
}

updateDisplay();
const bgInput = document.getElementById("bgUpload");

bgInput.addEventListener("change", function (e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (event) {
    document.body.style.backgroundImage = `url(${event.target.result})`;
  };

  reader.readAsDataURL(file);
});
function setCustomTime() {
  const time = document.getElementById("customTime").value;

  if (!time) {
    alert("Select a time first");
    return;
  }

  document.getElementById("timeDisplay").innerText = "Selected Time: " + time;
}