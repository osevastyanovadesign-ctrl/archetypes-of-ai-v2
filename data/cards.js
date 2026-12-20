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
    // WANDS — Жезлы
    "ace-of-wands": "images/cards/ace-of-wands.jpg",
    "two-of-wands": "images/cards/two-of-wands.jpg",
    "three-of-wands": "images/cards/three-of-wands.jpg",
    "four-of-wands": "images/cards/four-of-wands.jpg",
    "five-of-wands": "images/cards/five-of-wands.jpg",
    "six-of-wands": "images/cards/six-of-wands.jpg",
    "seven-of-wands": "images/cards/seven-of-wands.jpg",
    "eight-of-wands": "images/cards/eight-of-wand.jpg",
    "nine-of-wands": "images/cards/nine-of-wands.jpg",
    "ten-of-wands": "images/cards/ten-of-wands.jpg",
    "page-of-wands": "images/cards/page-of-wands.jpg",
    "knight-of-wands": "images/cards/knight-of-wand.jpg",
    "queen-of-wands": "images/cards/queen-of-wands.jpg",
    "king-of-wands": "images/cards/king-of-wands.jpg",

    // CUPS — Кубки
    "ace-of-cups": "images/cards/ace-of-cups.jpg",
    "two-of-cups": "images/cards/two-of-cups.jpg",
    "three-of-cups": "images/cards/three-of-cups.jpg",
    "four-of-cups": "images/cards/four-of-cups.jpg",
    "five-of-cups": "images/cards/five-of-cups.jpg",
    "six-of-cups": "images/cards/six-of-cups.jpg",
    "seven-of-cups": "images/cards/seven-of-cups.jpg",
    "eight-of-cups": "images/cards/eight-of-cups.jpg",
    "nine-of-cups": "images/cards/nine-of-cups.jpg",
    "ten-of-cups": "images/cards/ten-of-cups.jpg",
    "page-of-cups": "images/cards/page-of-cups.jpg",
    "knight-of-cups": "images/cards/knight-of-cups.jpg",
    "queen-of-cups": "images/cards/queen-of-cups.jpg",
    "king-of-cups": "images/cards/king-of-cups.jpg",

    // SWORDS — Мечи
    "ace-of-swords": "images/cards/ace-of-swords.jpg",
    "two-of-swords": "images/cards/two-of-swords.jpg",
    "three-of-swords": "images/cards/three-of-swords.jpg",
    "four-of-swords": "images/cards/four-of-swords.jpg",
    "five-of-swords": "images/cards/five-of-swords.jpg",
    "six-of-swords": "images/cards/six-of-swords.jpg",
    "seven-of-swords": "images/cards/seven-of-swords.jpg",
    "eight-of-swords": "images/cards/eight-of-swords.jpg",
    "nine-of-swords": "images/cards/nine-of-swords.jpg",
    "ten-of-swords": "images/cards/ten-of-swords.jpg",
    "page-of-swords": "images/cards/page-of-swords.jpg",
    "knight-of-swords": "images/cards/knight-of-swords.jpg",
    "queen-of-swords": "images/cards/queen-of-swords.jpg",
    "king-of-swords": "images/cards/king-of-swords.jpg",

    // PENTACLES — Пентакли
    "ace-of-pentacles": "images/cards/ace-of-pentacles.jpg",
    "two-of-pentacles": "images/cards/two-of-pentacles.jpg",
    "three-of-pentacles": "images/cards/three-of-pentacles.jpg",
    "four-of-pentacles": "images/cards/four-of-pentacles.jpg",
    "five-of-pentacles": "images/cards/five-of-pentacles.jpg",
    "six-of-pentacles": "images/cards/six-of-pentacles.jpg",
    "seven-of-pentacles": "images/cards/seven-of-pentacles.jpg",
    "eight-of-pentacles": "images/cards/eight-of-pentacles.jpg",
    "nine-of-pentacles": "images/cards/nine-of-pentacles.jpg",
    "ten-of-pentacles": "images/cards/ten-of-pentacles.jpg",
    "page-of-pentacles": "images/cards/page-of-pentacles.jpg",
    "knight-of-pentacles": "images/cards/knight-of-pentacles.jpg",
    "queen-of-pentacles": "images/cards/queen-of-pentacles.jpg",
    "king-of-pentacles": "images/cards/king-of-pentacles.jpg"
  };
  const swordsContent = {
    "ace-of-swords": {
      description: {
        ru: "Первая вспышка ясного разума на рассвете: ночной туман расступается, и мысль становится прямой, честной и точной. Не оружие для нападения, а луч истины, рассекающий иллюзии.",
        en: "The first flash of clear mind at dawn: night mist parts and thought becomes direct, honest, and precise—not a weapon for attack, but a beam of truth cutting through illusion."
      },
      question: {
        ru: "Что в твоей голове давно просится быть названным одним коротким, честным словом без оправданий?",
        en: "What in your mind has long been waiting to be named in one short, honest word without excuses?"
      }
    },
    "two-of-swords": {
      description: {
        ru: "Тишина перед выбором. Иногда нужно закрыть глаза и остановить внешний шум, чтобы услышать свой собственный честный ответ — прежде чем поднять клинок.",
        en: "Stillness before choice. Sometimes you must close your eyes and quiet the outer noise to hear your own honest answer before raising the blade."
      },
      question: {
        ru: "Чей голос в твоей голове звучит громче твоего собственного, когда ты пытаешься принять это решение?",
        en: "Whose voice in your head sounds louder than your own whenever you try to make this choice?"
      }
    },
    "three-of-swords": {
      description: {
        ru: "Честная, чистая боль правды, которая освобождает от иллюзий: как холодный горный ветер и утренний дождь, после которого воздух становится прозрачным и даёт дышать по-настоящему.",
        en: "The clean, honest ache of truth that sets you free from illusion—like a cool mountain wind and morning rain after which the air turns crystal clear and lets you truly breathe."
      },
      question: {
        ru: "Какую красивую сказку о происходящем ты до сих пор бережёшь, хотя от неё давно стало трудно дышать?",
        en: "What comforting fairy tale about the situation are you still protecting, even though it has long made it hard to breathe?"
      }
    },
    "four-of-swords": {
      description: {
        ru: "Даже самому острому клинку нужны ножны и покой. Законная пауза в тишине горного святилища, где мысль остывает, дышит и собирает силы перед следующим шагом.",
        en: "Even the sharpest blade needs a scabbard and rest. A rightful pause in the stillness of a mountain sanctuary where thought cools, breathes, and gathers strength for the next step."
      },
      question: {
        ru: "О чём ты перестанешь спорить сам с собой, если разрешишь себе просто положить меч в ножны до утра?",
        en: "What would you stop arguing with yourself about if you simply allowed yourself to sheathe the blade until morning?"
      }
    },
    "five-of-swords": {
      description: {
        ru: "Цена пустой победы: ты можешь оставить себе все мечи на холодной скале, но живое тепло и верные спутники уйдут вслед за тем, кто сохранил чистое сердце.",
        en: "The price of a hollow victory: you may keep every sword on the cold ridge, yet living warmth and loyal companions walk away with the one who kept a pure heart."
      },
      question: {
        ru: "Кого или что ты рискуешь потерять на этой скале, если докажешь свою правоту любой ценой?",
        en: "Who or what do you risk losing on this cold ridge if you prove yourself right at any cost?"
      }
    },
    "six-of-swords": {
      description: {
        ru: "Иногда ясность — это не битва, а тихое решение отплыть от старого берега. Бережная переправа усвоенного опыта по спокойной утренней воде туда, где туман уже рассеялся.",
        en: "Sometimes clarity is not a battle, but a quiet decision to push off from the old shore—ferrying hard-won experience across calm morning water toward where the mist has already cleared."
      },
      question: {
        ru: "Какой тяжёлый сундук со старого берега ты по привычке пытаешься затащить в лодку, хотя вода просит плыть налегке?",
        en: "Which heavy chest from the old shore are you still trying to haul into the boat out of habit, when the water asks you to travel light?"
      }
    },
    "seven-of-swords": {
      description: {
        ru: "Искусство обойти преграду умом, а не вступать в бессмысленный бой — тихий, выверенный шаг в сторону от лобового столкновения.",
        en: "The art of bypassing an obstacle with wit rather than pointless force—a quiet, measured step away from a head-on clash."
      },
      question: {
        ru: "Два меча ты оставил у колонны — от кого на самом деле ты сейчас уходишь на цыпочках: от чужих глаз или от собственного ответа?",
        en: "Two swords were left behind by the pillar—who are you really tiptoeing away from right now: others’ eyes, or your own answer?"
      }
    },
    "eight-of-swords": {
      description: {
        ru: "Самая крепкая тюрьма соткана из собственных мыслей, а дверь в ней никогда не была заперта. Стоит сделать один честный шаг на залитую солнцем горную тропу, и стены расступятся.",
        en: "The strongest prison is woven from one’s own thoughts, yet its door was never locked. Take one honest step toward the sunlit mountain path, and the walls part on their own."
      },
      question: {
        ru: "Лента на глазах завязана нетуго, а тропа впереди свободна — какую мысль ты используешь как предлог, чтобы не сделать шаг?",
        en: "The blindfold is loosely tied and the path ahead is open—which thought are you using as an excuse not to take a step?"
      }
    },
    "nine-of-swords": {
      description: {
        ru: "Ночь сгущает тревоги в тени, но ни один ночной страх не выдерживает первого утреннего луча. Тяжелее всего бывает ровно за пять минут до того, как в окно войдёт рассвет.",
        en: "Night thickens worries into shadows, yet no nocturnal fear survives the first morning ray. The heaviest hour is always five minutes before dawn enters the window."
      },
      question: {
        ru: "Какой из твоих ночных страхов рассыплется первым, если просто открыть окно навстречу утреннему воздуху?",
        en: "Which of your midnight fears would dissolve first if you simply opened the window to the morning air?"
      }
    },
    "ten-of-swords": {
      description: {
        ru: "Точка, за которой уже некуда падать, и первый вздох нового утра. Прошлые испытания тают, как полупрозрачный утренний лёд на рассвете, уступая место чистой ясности.",
        en: "The point beyond which there is nowhere left to fall, and the first breath of morning. Past trials melt like translucent dawn ice, giving way to pure clarity."
      },
      question: {
        ru: "Что изменится в твоём утре, если признать: эта история закончилась, и больше не нужно её реанимировать?",
        en: "What shifts in your morning once you admit this chapter is over and no longer needs to be kept on life support?"
      }
    },
    "knight-of-swords": {
      description: {
        ru: "Стремительный ветер идеи на горном перевале: смелый рывок вперёд, в котором важно не потерять из виду главное, ради чего ты начал этот путь.",
        en: "A swift wind of idea across the mountain pass—a bold surge forward where what matters most is never losing sight of why you began the journey."
      },
      question: {
        ru: "Если ты долетишь до перевала быстрее всех, не окажется ли, что в спешке ты оставил позади сам смысл дороги?",
        en: "If you reach the mountain pass faster than everyone else, might you find that in your haste you left the very purpose of the road behind?"
      }
    },
    "king-of-swords": {
      description: {
        ru: "Истинная зрелость разума не прячется за стенами трона — она выходит в путь. Король Мечей держит свой прозрачный хрустальный меч на открытом перевале и отвечает за каждое решение при ясном утреннем свете.",
        en: "True maturity of mind does not hide behind throne walls—it walks the road. The King of Swords holds his transparent crystal blade on the open pass, answering for every decision in clear morning light."
      },
      question: {
        ru: "Под каким своим решением ты готов поставить подпись при ярком дневном свете, не прячась за чужие советы?",
        en: "Which decision of yours are you ready to sign your name under in broad daylight, without hiding behind anyone else’s advice?"
      }
    }
  };

  const swordsMeta = {
    element: { ru: "Воздух", en: "Air" },
    direction: { ru: "Восток", en: "East" },
    season: { ru: "Зима", en: "Winter" },
    voice: {
      ru: "Живой диалог · ChatGPT, Gemini, Алиса, Sola",
      en: "Live Dialogue · ChatGPT, Gemini, Alice, Sola"
    }
  };

    const minorCards = suits.flatMap((suit) =>
    ranks.map((rank) => {
      const id = `${rank.id}-of-${suit.id}`;
      const en = `${rank.en} of ${suit.en}`;
      const ru = `${rank.ru} ${suit.ru}`;
      const labelEn = rank.isCourt ? `${suit.en} · Court Card` : `${suit.en} · ${suit.elementEn}`;
      const labelRu = rank.isCourt ? `${suit.nomRu} · Карта Двора` : `${suit.nomRu} · ${suit.elementRu}`;

      const swordData = suit.id === "swords" ? swordsContent[id] : null;
      const isAuthoredSword = Boolean(swordData);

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
        description: swordData?.description || AUTHORED_DESCRIPTIONS[id] || makePlaceholderDescription(en, ru, `${suit.en} Minor Arcana`, `Младший Аркан масти ${suit.ru}`),
        ...(isAuthoredSword ? {
          question: swordData.question,
          ...swordsMeta
        } : {}),
        keywords: {
          en: [en.toLowerCase(), rank.en.toLowerCase(), suit.id, rank.isCourt ? "court" : "minor arcana"],
          ru: [ru.toLowerCase(), rank.ru.toLowerCase(), suit.nomRu.toLowerCase(), rank.isCourt ? "двор" : "младшие арканы"]
        }
      };
    })
  );

  window.CARDS = [...majorCards, ...minorCards];
})();
