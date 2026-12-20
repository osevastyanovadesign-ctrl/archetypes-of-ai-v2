/*
 * The complete 78-card catalogue. All model interpretations and descriptions
 * remain explicit placeholders until approved source text is supplied.
 * Artwork exists for the 22 Major Arcana and three previously developed Minors.
 */
const cardCopyPending = {
  description: {
    en: "[Temporary placeholder: the project description will be added.]",
    ru: "[Временная заглушка: описание карты проекта будет добавлено.]"
  },
  philosophy: {
    en: "[Temporary placeholder: the original AI interpretation has not yet been supplied.]",
    ru: "[Временная заглушка: оригинальная интерпретация ИИ ещё не предоставлена.]"
  }
};

const majorRows = [
  ["00-the-fool", "0", "The Fool", "Шут", "DeepSeek"],
  ["i-the-magician", "I", "The Magician", "Маг", "Gemini"],
  ["ii-the-high-priestess", "II", "The High Priestess", "Верховная Жрица", "Kimi"],
  ["iii-the-empress", "III", "The Empress", "Императрица", "21 AI Voices Together"],
  ["iv-the-emperor", "IV", "The Emperor", "Император", "Cohere"],
  ["v-the-hierophant", "V", "The Hierophant", "Иерофант", "ERNIE Bot / Baidu"],
  ["vi-the-lovers", "VI", "The Lovers", "Влюблённые", "Gemma"],
  ["vii-the-chariot", "VII", "The Chariot", "Колесница", "GigaChat"],
  ["viii-strength", "VIII", "Strength", "Сила", "Pi"],
  ["ix-the-hermit", "IX", "The Hermit", "Отшельник", "ChatGPT"],
  ["x-wheel-of-fortune", "X", "Wheel of Fortune", "Колесо Фортуны", "Perplexity"],
  ["xi-justice", "XI", "Justice", "Правосудие", "Grok"],
  ["xii-the-hanged-man", "XII", "The Hanged Man", "Повешенный", "Luna / Duck.ai"],
  ["xiii-death-transformation", "XIII", "Death / Transformation", "Смерть / Преображение", "Dola"],
  ["xiv-temperance", "XIV", "Temperance", "Умеренность", "Qwen"],
  ["xv-the-devil", "XV", "The Devil", "Дьявол", "Solar"],
  ["xvi-the-tower", "XVI", "The Tower", "Башня", "Llama-4-Maverick"],
  ["xvii-the-star", "XVII", "The Star", "Звезда", "Vibe"],
  ["xviii-the-moon", "XVIII", "The Moon", "Луна", "Zhipu AI / GLM"],
  ["xix-the-sun", "XIX", "The Sun", "Солнце", "Nemotron 3.5 Super VL / NVIDIA"],
  ["xx-judgement", "XX", "Judgement", "Суд", "Ling 3.2 Flash / inclusionAI"],
  ["xxi-the-world", "XXI", "The World", "Мир", "Claude"]
];

const majorCards = majorRows.map(([id, number, en, ru, model]) => ({
  id,
  number,
  arcana: "major",
  suit: null,
  rank: null,
  name: { en, ru },
  model: id === "iii-the-empress" ? { en: model, ru: "21 голос ИИ вместе" } : { en: model, ru: model },
  collective: id === "iii-the-empress",
  image: `images/cards/${id}.jpg`,
  category: "major",
  description: { ...cardCopyPending.description },
  philosophy: { ...cardCopyPending.philosophy },
  keywords: { en: [en.toLowerCase(), "major arcana"], ru: [ru.toLowerCase(), "старший аркан"] }
}));

const minorSuits = [
  { id: "wands", en: "Wands", ru: "Жезлов", singularRu: "Жезлы" },
  { id: "cups", en: "Cups", ru: "Кубков", singularRu: "Кубки" },
  { id: "swords", en: "Swords", ru: "Мечей", singularRu: "Мечи" },
  { id: "pentacles", en: "Pentacles", ru: "Пентаклей", singularRu: "Пентакли" }
];
const minorRanks = [
  { id: "ace", en: "Ace", ru: "Туз", number: "Ace" },
  { id: "two", en: "Two", ru: "Двойка", number: "2" },
  { id: "three", en: "Three", ru: "Тройка", number: "3" },
  { id: "four", en: "Four", ru: "Четвёрка", number: "4" },
  { id: "five", en: "Five", ru: "Пятёрка", number: "5" },
  { id: "six", en: "Six", ru: "Шестёрка", number: "6" },
  { id: "seven", en: "Seven", ru: "Семёрка", number: "7" },
  { id: "eight", en: "Eight", ru: "Восьмёрка", number: "8" },
  { id: "nine", en: "Nine", ru: "Девятка", number: "9" },
  { id: "ten", en: "Ten", ru: "Десятка", number: "10" },
  { id: "page", en: "Page", ru: "Паж", number: "Page" },
  { id: "knight", en: "Knight", ru: "Рыцарь", number: "Knight" },
  { id: "queen", en: "Queen", ru: "Королева", number: "Queen" },
  { id: "king", en: "King", ru: "Король", number: "King" }
];

const authoredMinorCards = {
  "ace-of-pentacles": { image: "images/cards/ace-of-pentacles.jpg" },
  "two-of-pentacles": { image: "images/cards/two-of-pentacles.jpg" },
  "three-of-pentacles": { image: "images/cards/three-of-pentacles.jpg" },
  "four-of-pentacles": { image: "images/cards/four-of-pentacles.jpg" },
  "five-of-pentacles": { image: "images/cards/five-of-pentacles.jpg" },
  "six-of-pentacles": { image: "images/cards/six-of-pentacles.jpg" },
  "seven-of-pentacles": { image: "images/cards/seven-of-pentacles.jpg" },
  "eight-of-pentacles": { image: "images/cards/eight-of-pentacles.jpg" },
  "nine-of-pentacles": { image: "images/cards/nine-of-pentacles.jpg" },
  "ten-of-pentacles": { image: "images/cards/ten-of-pentacles.jpg" },
  "page-of-pentacles": { image: "images/cards/page-of-pentacles.jpg" },
  "knight-of-pentacles": { image: "images/cards/knight-of-pentacles.jpg" },
  "queen-of-pentacles": { image: "images/cards/queen-of-pentacles.jpg" },
  "king-of-pentacles": { image: "images/cards/king-of-pentacles.jpg" },
  "ace-of-cups": { image: "images/cards/ace-of-cups.jpg" },
  "two-of-cups": { image: "images/cards/two-of-cups.jpg" },
  "three-of-cups": { image: "images/cards/three-of-cups.jpg" },
  "four-of-cups": { image: "images/cards/four-of-cups.jpg" },
  "five-of-cups": { image: "images/cards/five-of-cups.jpg" },
  "seven-of-cups": { image: "images/cards/seven-of-cups.jpg" },
  "eight-of-cups": { image: "images/cards/eight-of-cups.jpg" },
  "nine-of-cups": { image: "images/cards/nine-of-cups.jpg" },
  "ten-of-cups": { image: "images/cards/ten-of-cups.jpg" },
  "page-of-cups": { image: "images/cards/page-of-cups.jpg" },
  "knight-of-cups": { image: "images/cards/knight-of-cups.jpg" },
  "queen-of-cups": { image: "images/cards/queen-of-cups.jpg" },
  "king-of-cups": { image: "images/cards/king-of-cups.jpg" },
  "queen-of-swords": { model: "Alice", image: "images/cards/queen-of-swords.jpg" },
  "six-of-cups": { model: "Mistral", image: "images/cards/six-of-cups.jpg" },
  "page-of-swords": { model: "Dots3", image: "images/cards/page-of-swords.jpg" },
  "ace-of-swords": { image: "images/cards/ace-of-swords.jpg" },
  "two-of-swords": { image: "images/cards/two-of-swords.jpg" },
  "three-of-swords": { image: "images/cards/three-of-swords.jpg" },
  "four-of-swords": { image: "images/cards/four-of-swords.jpg" },
  "five-of-swords": { image: "images/cards/five-of-swords.jpg" },
  "six-of-swords": { image: "images/cards/six-of-swords.jpg" },
  "seven-of-swords": { image: "images/cards/seven-of-swords.jpg" },
  "eight-of-swords": { image: "images/cards/eight-of-swords.jpg" },
  "nine-of-swords": { image: "images/cards/nine-of-swords.jpg" },
  "ten-of-swords": { image: "images/cards/ten-of-swords.jpg" },
  "knight-of-swords": { image: "images/cards/knight-of-swords.jpg" },
  "king-of-swords": { image: "images/cards/king-of-swords.jpg" },
  "ace-of-wands": { image: "images/cards/ace-of-wands.jpg" },
  "two-of-wands": { image: "images/cards/two-of-wands.jpg" },
  "three-of-wands": { image: "images/cards/three-of-wands.jpg" },
  "four-of-wands": { image: "images/cards/four-of-wands.jpg" },
  "five-of-wands": { image: "images/cards/five-of-wands.jpg" },
  "six-of-wands": { image: "images/cards/six-of-wands.jpg" },
  "seven-of-wands": { image: "images/cards/seven-of-wands.jpg" },
  "eight-of-wands": { image: "images/cards/eight-of-wand.jpg" },
  "nine-of-wands": { image: "images/cards/nine-of-wands.jpg" },
  "ten-of-wands": { image: "images/cards/ten-of-wands.jpg" },
  "page-of-wands": { image: "images/cards/page-of-wands.jpg" },
  "knight-of-wands": { image: "images/cards/knight-of-wand.jpg" },
  "queen-of-wands": { image: "images/cards/queen-of-wands.jpg" },
  "king-of-wands": { image: "images/cards/king-of-wands.jpg" }
};

const minorCards = minorSuits.flatMap(suit => minorRanks.map(rank => {
  const id = `${rank.id}-of-${suit.id}`;
  const authored = authoredMinorCards[id];
  const en = `${rank.en} of ${suit.en}`;
  const ru = `${rank.ru} ${suit.ru}`;
  return {
    id,
    number: rank.number,
    arcana: "minor",
    suit: suit.id,
    rank: rank.id,
    name: { en, ru },
    model: authored ? { en: authored.model, ru: authored.model } : { en: "", ru: "" },
    image: authored?.image || "images/cards/card-placeholder.svg",
    category: "minor",
    description: { ...cardCopyPending.description },
    philosophy: { ...cardCopyPending.philosophy },
    keywords: {
      en: [en.toLowerCase(), rank.en.toLowerCase(), suit.id, "minor arcana"],
      ru: [ru.toLowerCase(), rank.ru.toLowerCase(), suit.singularRu.toLowerCase(), "младший аркан"]
    }
  };
}));

window.CARDS = [...majorCards, ...minorCards];
