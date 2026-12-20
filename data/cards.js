/*
 * Complete 78-card catalog for "Таро «Рыжий Кот»" / "The Red Cat Tarot".
 * 22 Major Arcana + 56 Minor Arcana (Wands, Cups, Swords, Pentacles).
 * Flagship cards carry complete literary copy; remaining cards hold balanced
 * editorial placeholders of matching length until final manuscripts arrive.
 */
(function () {
  const AUTHORED_DESCRIPTIONS = {
    "00-the-fool": {
      en: "A threshold drawn in warm chalk before the cliff dissolves into sky. The Fool steps forward without a map, trusting the quiet instinct shared by a wandering Maine Coon and a watchful Red Dachshund at his heels. Zero is not emptiness — it is the rare breath before form hardens into habit, inviting you to trade certainty for wonder.",
      ru: "Порог, очерченный тёплым мелом там, где обрыв растворяется в утреннем небе. Шут делает шаг без карты маршрута, доверяя чутью, которое разделяют странствующий мейн-кун и внимательная рыжая такса у его ног. Ноль — это не пустота, а редкий вдох до того, как выбор застынет в привычке: приглашение сменить расчёт на живое открытие."
    },
    "ace-of-wands": {
      en: "South · Element of Fire. A single living ember held high above the studio table, before ambition turns into noise. The Red Cat Tarot frames this Ace as pure creative ignition: warm cedar, struck matchlight, and the silent readiness of two companions watching a new idea catch flame. Act while the spark still belongs only to intuition.",
      ru: "Юг · Стихия Огня. Живая искра творческой воли, поднятая над столом прежде, чем замысел обрастёт сомнениями и шумом. В колоде «Рыжий Кот» Туз Жезлов — это мгновение чистого импульса: тёплый кедр, вспышка света и собранный взгляд хранителей, чующих начало большого дела. Действуйте, пока огонь принадлежит живому вдохновению."
    },
    "ace-of-cups": {
      en: "West · Element of Water. Stillness gathered in a stoneware vessel until the surface mirrors the room cleanly. This Ace marks the quiet opening of empathy, creative receptivity, and unforced affection. Rather than overflowing all at once, the water waits at the brim — steady enough to reflect what truly matters beneath everyday haste.",
      ru: "Запад · Стихия Воды. Тишина, собранная в тёплой керамической чаше до той ясности, когда поверхность отражает свет без единой ряби. Туз Кубков открывает пространство доверия, тонкого сопереживания и неспешной нежности. Вода не переливается через край в суете — она ждёт у кромки, чтобы вернуть вам подлинное чувство."
    }
  };

  function makePlaceholderDescription(enName, ruName, arcanaLabelEn, arcanaLabelRu) {
    return {
      en: `${enName} (${arcanaLabelEn}) unfolds within the Red Cat Tarot visual canon, watched over by the Maine Coon and the Red Dachshund. Its full author commentary is being prepared for publication and will explore how this archetype guides quiet daily reflection and intuitive reading.`,
      ru: `Карта «${ruName}» (${arcanaLabelRu}) принадлежит авторскому канону колоды «Рыжий Кот» со сквозными хранителями — мейн-куном и рыжей таксой. Полный художественный текст этого Аркана готовится к публикации и раскроет его тихий символ, настроение и подсказку в раскладе.`
    };
  }

  const majorSpecs = [
    ["00-the-fool", "0", "The Fool", "Шут", "images/cards/00-the-fool.jpg"],
    ["i-the-magician", "I", "The Magician", "Маг", "images/cards/i-the-magician.jpg"],
    ["ii-the-high-priestess", "II", "The High Priestess", "Верховная Жрица", "images/cards/ii-the-high-priestess.jpg"],
    ["iii-the-empress", "III", "The Empress", "Императрица", "images/cards/iii-the-empress.jpg"],
    ["iv-the-emperor", "IV", "The Emperor", "Император", "images/cards/iv-the-emperor.jpg"],
    ["v-the-hierophant", "V", "The Hierophant", "Иерофант", "images/cards/v-the-hierophant.jpg"],
    ["vi-the-lovers", "VI", "The Lovers", "Влюблённые", "images/cards/vi-the-lovers.jpg"],
    ["vii-the-chariot", "VII", "The Chariot", "Колесница", "images/cards/vii-the-chariot.jpg"],
    ["viii-strength", "VIII", "Strength", "Сила", "images/cards/viii-strength.jpg"],
    ["ix-the-hermit", "IX", "The Hermit", "Отшельник", "images/cards/ix-the-hermit.jpg"],
    ["x-wheel-of-fortune", "X", "Wheel of Fortune", "Колесо Фортуны", "images/cards/x-wheel-of-fortune.jpg"],
    ["xi-justice", "XI", "Justice", "Правосудие", "images/cards/xi-justice.jpg"],
    ["xii-the-hanged-man", "XII", "The Hanged Man", "Повешенный", "images/cards/xii-the-hanged-man.jpg"],
    ["xiii-death-transformation", "XIII", "Death / Transformation", "Смерть / Преображение", "images/cards/xiii-death-transformation.jpg"],
    ["xiv-temperance", "XIV", "Temperance", "Умеренность", "images/cards/xiv-temperance.jpg"],
    ["xv-the-devil", "XV", "The Devil", "Дьявол", "images/cards/xv-the-devil.jpg"],
    ["xvi-the-tower", "XVI", "The Tower", "Башня", "images/cards/xvi-the-tower.jpg"],
    ["xvii-the-star", "XVII", "The Star", "Звезда", "images/cards/xvii-the-star.jpg"],
    ["xviii-the-moon", "XVIII", "The Moon", "Луна", "images/cards/xviii-the-moon.jpg"],
    ["xix-the-sun", "XIX", "The Sun", "Солнце", "images/cards/xix-the-sun.jpg"],
    ["xx-judgement", "XX", "Judgement", "Суд", "images/cards/xx-judgement.jpg"],
    ["xxi-the-world", "XXI", "The World", "Мир", "images/cards/xxi-the-world.jpg"]
  ];

  const majorCards = majorSpecs.map(([id, number, en, ru, image]) => ({
    id,
    number,
    arcana: "major",
    suit: null,
    rank: null,
    isCourt: false,
    name: { en, ru },
    subtitle: { en: `Major Arcana · ${number}`, ru: `Старший Аркан · ${number}` },
    image,
    description: AUTHORED_DESCRIPTIONS[id] || makePlaceholderDescription(en, ru, `Major Arcana ${number}`, `Старший Аркан ${number}`),
    keywords: {
      en: [en.toLowerCase(), "major arcana", "red cat tarot", "maine coon", "dachshund"],
      ru: [ru.toLowerCase(), "старшие арканы", "рыжий кот", "мейн-кун", "такса"]
    }
  }));

  const suits = [
    { id: "wands", en: "Wands", ru: "Жезлов", nomRu: "Жезлы", elementEn: "South · Fire", elementRu: "Юг · Огонь" },
    { id: "cups", en: "Cups", ru: "Кубков", nomRu: "Кубки", elementEn: "West · Water", elementRu: "Запад · Вода" },
    { id: "swords", en: "Swords", ru: "Мечей", nomRu: "Мечи", elementEn: "East · Air", elementRu: "Восток · Воздух" },
    { id: "pentacles", en: "Pentacles", ru: "Пентаклей", nomRu: "Пентакли", elementEn: "North · Earth", elementRu: "Север · Земля" }
  ];

  const ranks = [
    { id: "ace", en: "Ace", ru: "Туз", number: "Ace", isCourt: false },
    { id: "two", en: "Two", ru: "Двойка", number: "2", isCourt: false },
    { id: "three", en: "Three", ru: "Тройка", number: "3", isCourt: false },
    { id: "four", en: "Four", ru: "Четвёрка", number: "4", isCourt: false },
    { id: "five", en: "Five", ru: "Пятёрка", number: "5", isCourt: false },
    { id: "six", en: "Six", ru: "Шестёрка", number: "6", isCourt: false },
    { id: "seven", en: "Seven", ru: "Семёрка", number: "7", isCourt: false },
    { id: "eight", en: "Eight", ru: "Восьмёрка", number: "8", isCourt: false },
    { id: "nine", en: "Nine", ru: "Девятка", number: "9", isCourt: false },
    { id: "ten", en: "Ten", ru: "Десятка", number: "10", isCourt: false },
    { id: "page", en: "Page", ru: "Паж", number: "Page", isCourt: true },
    { id: "knight", en: "Knight", ru: "Рыцарь", number: "Knight", isCourt: true },
    { id: "queen", en: "Queen", ru: "Королева", number: "Queen", isCourt: true },
    { id: "king", en: "King", ru: "Король", number: "King", isCourt: true }
  ];

  const customMinorImages = {
    "ace-of-cups": "images/cards/ace-of-cups.svg",
    "six-of-cups": "images/cards/six-of-cups.jpg",
    "page-of-swords": "images/cards/page-of-swords.jpg",
    "queen-of-swords": "images/cards/queen-of-swords.jpg"
  };

  const minorCards = suits.flatMap((suit) =>
    ranks.map((rank) => {
      const id = `${rank.id}-of-${suit.id}`;
      const en = `${rank.en} of ${suit.en}`;
      const ru = `${rank.ru} ${suit.ru}`;
      const labelEn = rank.isCourt ? `${suit.en} · Court Card` : `${suit.en} · ${suit.elementEn}`;
      const labelRu = rank.isCourt ? `${suit.nomRu} · Карта Двора` : `${suit.nomRu} · ${suit.elementRu}`;
      return {
        id,
        number: rank.number,
        arcana: "minor",
        suit: suit.id,
        rank: rank.id,
        isCourt: rank.isCourt,
        name: { en, ru },
        subtitle: { en: labelEn, ru: labelRu },
        image: customMinorImages[id] || "images/cards/card-placeholder.svg",
        description: AUTHORED_DESCRIPTIONS[id] || makePlaceholderDescription(en, ru, `${suit.en} Minor Arcana`, `Младший Аркан масти ${suit.ru}`),
        keywords: {
          en: [en.toLowerCase(), rank.en.toLowerCase(), suit.id, rank.isCourt ? "court" : "minor arcana"],
          ru: [ru.toLowerCase(), rank.ru.toLowerCase(), suit.nomRu.toLowerCase(), rank.isCourt ? "двор" : "младшие арканы"]
        }
      };
    })
  );

  window.CARDS = [...majorCards, ...minorCards];
})();
