const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const context = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(__dirname, "docs/translit.js"), "utf8"), context);
const { transliterate } = context;
const cases = [
  ["Қазақстанда инвестициялауды қалай бастау керек", "qazaqstanda-investitsiyalaudy-qalay-bastau-kerek"],
  ["Ә Ғ Қ Ң Ө Ұ Ү Һ І", "ae-gh-q-ng-oe-u-ue-h-i"],
  ["ә ғ қ ң ө ұ ү һ і", "ae-gh-q-ng-oe-u-ue-h-i"],
  ["  «Қаржы» — 2026 / SEO?!  ", "qarzhy-2026-seo"],
  ["ҚҚққ", "qqqq"],
  ["Подъём, съешь ещё щей!", "podem-sesh-eshche-shchey"],
  ["и\u0306 / е\u0308 / café", "y-e-cafe"],
  ["**\n💸?!—", ""],
  ["", ""],
  ["Жаңалық, Үміт!", "Zhangalyq, Uemit!", "text"],
  ["ҒАЛЫМ / ЩУКА", "GHALYM / SHCHUKA", "text"],
  ["  Іс…\nҚала!  ", "  Is…\nQala!  ", "text"]
];
for (const [input, expected, mode] of cases) assert.equal(transliterate(input, mode), expected);
console.log(cases.length + " transliteration cases passed");
