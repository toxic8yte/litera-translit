"use strict";

const byId = id => document.getElementById(id);
const source = byId("source");
const result = byId("result");
const copyButton = byId("copy");
const clearButton = byId("clear");
const themeButton = byId("theme");
let feedbackTimer;
let copyAttempt = 0;

function update() {
  copyAttempt++;
  clearTimeout(feedbackTimer);
  const mode = document.querySelector('input[name="mode"]:checked').value;
  result.value = transliterate(source.value, mode);
  byId("count").textContent = "Символов: " + Array.from(source.value).length;
  byId("feedback").textContent = "";
  byId("copy-label").textContent = "Скопировать";
  copyButton.disabled = !result.value;
  clearButton.disabled = !source.value;
}

source.addEventListener("input", update);
document.querySelector(".switch").addEventListener("change", update);
clearButton.addEventListener("click", () => {
  source.value = "";
  update();
  source.focus();
});
copyButton.addEventListener("click", async () => {
  const attempt = ++copyAttempt;
  let copied = false;
  try {
    await navigator.clipboard.writeText(result.value);
    copied = true;
  } catch {
    if (attempt !== copyAttempt) return;
    result.focus();
    result.select();
    try { copied = document.execCommand("copy"); } catch {}
    if (copied) copyButton.focus();
  }
  if (attempt !== copyAttempt) return;
  clearTimeout(feedbackTimer);
  byId("feedback").textContent = copied ? "Текст в буфере обмена." : "Текст выделен. Используйте команду копирования.";
  if (copied) {
    byId("copy-label").textContent = "Скопировано";
    feedbackTimer = setTimeout(() => {
      byId("feedback").textContent = "";
      byId("copy-label").textContent = "Скопировать";
    }, 2200);
  }
});

function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  byId("theme-label").textContent = dark ? "Светлая тема" : "Тёмная тема";
  document.querySelector('meta[name="theme-color"]').content = dark ? "#161e1b" : "#f6f7f4";
}
setTheme(document.documentElement.dataset.theme === "dark");
themeButton.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  setTheme(dark);
  try { localStorage.setItem("litera-theme", dark ? "dark" : "light"); } catch {}
});

const alphabet = byId("alphabet");
for (const [letter, latin] of Object.entries(kazakhLetters)) {
  const upper = letter.toUpperCase();
  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-label", upper + " — " + latin);
  button.setAttribute("aria-pressed", String(letter === "қ"));
  const bold = document.createElement("b");
  bold.textContent = upper;
  const spelling = document.createElement("span");
  spelling.textContent = latin;
  button.append(bold, spelling);
  button.addEventListener("click", () => {
    alphabet.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
    button.setAttribute("aria-pressed", "true");
    byId("glyph-from").textContent = upper;
    byId("glyph-to").textContent = latin;
  });
  alphabet.append(button);
}
update();
