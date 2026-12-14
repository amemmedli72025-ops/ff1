const START_SECONDS = 14 * 24 * 60 * 60;

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function getEndTime() {
  let endTime = localStorage.getItem("countdownEnd");

  if (!endTime) {
    endTime = Date.now() + START_SECONDS * 1000;
    localStorage.setItem("countdownEnd", endTime);
  }

  return Number(endTime);
}

function twoDigits(number) {
  return String(number).padStart(2, "0");
}

function showNumber(element, value) {
  const text = twoDigits(value);

  if (element.textContent === text) {
    return;
  }

  element.textContent = text;

  element.classList.remove("flip");
  void element.offsetWidth;
  element.classList.add("flip");
}

function updateDisplay() {
  const endTime = getEndTime();
  const totalSeconds = Math.max(0, Math.floor((endTime - Date.now()) / 1000));

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  showNumber(daysEl, days);
  showNumber(hoursEl, hours);
  showNumber(minutesEl, minutes);
  showNumber(secondsEl, seconds);
}

updateDisplay();
setInterval(updateDisplay, 1000);
