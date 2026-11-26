"use strict";

// Practical ASCII spellings for URL slugs. The reference panel uses the same map.
const kazakhLetters = Object.freeze({
  ә: "ae", ғ: "gh", қ: "q", ң: "ng", ө: "oe", ұ: "u", ү: "ue", һ: "h", і: "i"
});
const cyrillicLetters = Object.freeze({
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh",
  з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o",
  п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "kh", ц: "ts",
  ч: "ch", ш: "sh", щ: "shch", ъ: "", ы: "y", ь: "", э: "e",
  ю: "yu", я: "ya", ...kazakhLetters
});

function transliterate(text, mode = "url") {
  const latin = text.normalize("NFC").replace(/\p{Script=Cyrillic}+/gu, word => {
    const capitals = word.length > 1 && word === word.toUpperCase();
    return Array.from(word, letter => {
      const lower = letter.toLowerCase();
      const value = cyrillicLetters[lower];
      if (value === undefined) return letter;
      if (mode === "url" || lower === letter) return value;
      if (capitals) return value.toUpperCase();
      return value.charAt(0).toUpperCase() + value.slice(1);
    }).join("");
  });
  if (mode === "text") return latin;
  return latin.normalize("NFKD").toLowerCase()
    .replace(/\p{M}+/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
