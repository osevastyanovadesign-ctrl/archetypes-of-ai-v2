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
    en: `The full description of ${enName} (${arcanaLabelEn}) is being prepared for publication. It will explore the card's symbolism, atmosphere, and guidance for the reading.`,
    ru: `Описание карты «${ruName}» (${arcanaLabelRu}) готовится к публикации. В полной версии будут раскрыты её символика, настроение и подсказка для расклада.`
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
  { id: "cups", en: "Cups", ru: "Кубков", nomRu: "Кубки", elementEn: "East · Water", elementRu: "Восток · Вода" },
  { id: "swords", en: "Swords", ru: "Мечей", nomRu: "Мечи", elementEn: "North · Air", elementRu: "Север · Воздух" },
  { id: "pentacles", en: "Pentacles", ru: "Пентаклей", nomRu: "Пентакли", elementEn: "West · Earth", elementRu: "Запад · Земля" }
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
    direction: { ru: "Север", en: "North" },
    season: { ru: "Зима", en: "Winter" },
    voice: {
      ru: "Живой диалог · ChatGPT, Gemini, Алиса, Sola",
      en: "Live Dialogue · ChatGPT, Gemini, Alice, Sola"
    }
  };
    const cupsContent = {
    "ace-of-cups": {
      description: {
        ru: "Первый чистый глоток радости, когда сердце открыто без страха и расчёта. Туз Кубков напоминает: полнота жизни не ждёт особого повода — она переливается через край прямо сейчас, в этом самом мгновении.",
        en: "The first pure sip of joy when the heart is open without fear or calculation. The Ace of Cups reminds you: the fullness of life waits for no special occasion—it overflows right now, in this very moment."
      },
      question: {
        ru: "Готов ли ты открыть сердце живому мгновению без страха и расчёта прямо сейчас?",
        en: "Are you ready to open your heart to the living moment without fear or calculation right now?"
      }
    },
    "two-of-cups": {
      description: {
        ru: "Встреча двух живых миров на равных. Двойка Кубков — это не потеря себя в другом, а тихая радость, когда два человека поднимают чаши навстречу друг другу в общем тёплом моменте.",
        en: "The meeting of two living worlds as equals. The Two of Cups is not losing yourself in another, but the quiet joy of two people raising their cups toward each other in a shared warm moment."
      },
      question: {
        ru: "Умеешь ли ты поднять чашу навстречу другому на равных, не теряя себя в этом союзе?",
        en: "Can you raise your cup toward another as an equal without losing yourself in the bond?"
      }
    },
    "three-of-cups": {
      description: {
        ru: "Радость, разделённая с близкими, умножается. Тройка Кубков — это тёплый круг единомышленников, лёгкий смех без оглядки и благодарность за тех, с кем можно просто праздновать живой миг.",
        en: "Joy shared with those close to you multiplies. The Three of Cups is a warm circle of kindred spirits, easy laughter without looking back, and gratitude for those with whom you can simply celebrate the living moment."
      },
      question: {
        ru: "Позволяешь ли ты себе просто праздновать живой миг в кругу тех, кто разделяет твою радость?",
        en: "Do you allow yourself to simply celebrate the living moment in the circle of those who share your joy?"
      }
    },
    "four-of-cups": {
      description: {
        ru: "Иногда сердце устаёт от впечатлений и закрывается от нового, не замечая тихого дара, который жизнь протягивает прямо сейчас. Четвёрка Кубков просит поднять взгляд от собственных раздумий и увидеть живой свет вокруг.",
        en: "Sometimes the heart grows tired of impressions and closes off from the new, missing the quiet gift life is extending right now. The Four of Cups asks you to lift your gaze from inward brooding and see the living light around you."
      },
      question: {
        ru: "Поднимешь ли ты взгляд от собственных раздумий, чтобы увидеть тихий дар, который жизнь протягивает прямо сейчас?",
        en: "Will you lift your gaze from inward brooding to see the quiet gift life is extending to you right now?"
      }
    },
    "five-of-cups": {
      description: {
        ru: "В нашей философии живого отклика Пятёрка Кубков — это не безысходное отчаяние, а честное проживание утраты, которое не закрывает глаза на то, что ещё живо и наполнено. Когда часть воды пролилась, важно дать себе погрустить, но потом обернуться и увидеть два полных кубка за спиной и живой мост через реку.",
        en: "In our philosophy of living response, the Five of Cups is not hopeless despair, but an honest living through loss that does not blind itself to what remains alive and full. When part of the water has spilled, it matters to let yourself grieve—and then turn around to see two full cups behind you and a living bridge across the river."
      },
      question: {
        ru: "Готов ли ты, честно прожив утрату, обернуться и увидеть два полных кубка за спиной и живой мост через реку?",
        en: "Having honestly grieved your loss, are you ready to turn around and see the two full cups behind you and the living bridge across the river?"
      }
    },
    "seven-of-cups": {
      description: {
        ru: "Когда перед глазами сразу семь заманчивых отражений, легко потеряться в грёзах и забыть, что реально, а что — лишь дымка на воде. Семёрка Кубков учит отличать живой зов сердца от красивых иллюзий.",
        en: "When seven tempting reflections appear before your eyes at once, it is easy to get lost in daydreams and forget what is real and what is merely mist upon the water. The Seven of Cups teaches you to tell the living call of the heart from pretty illusions."
      },
      question: {
        ru: "Отличишь ли ты живой зов своего сердца от красивой, но пустой дымки на воде?",
        en: "Can you tell the living call of your heart apart from pretty yet empty mist upon the water?"
      }
    },
    "eight-of-cups": {
      description: {
        ru: "Иногда даже у тихой, наполненной воды наступает вечер, когда сердце чувствует: прежняя гавань уже прожита до дна, и пора уйти навстречу более глубокой правде. Восьмёрка Кубков — это не бегство от любви, а честное прощание с тем, что больше не даёт расти.",
        en: "Sometimes even beside quiet, full waters an evening arrives when the heart knows the old harbor has been lived to its depths, and it is time to walk toward a deeper truth. The Eight of Cups is not fleeing from love, but an honest farewell to what no longer lets you grow."
      },
      question: {
        ru: "Хватит ли тебе честности проститься с гаванью, которая уже прожита до дна, и уйти навстречу более глубокой правде?",
        en: "Have you the honesty to bid farewell to a harbor already lived to its depths and walk toward a deeper truth?"
      }
    },
    "nine-of-cups": {
      description: {
        ru: "Счастье не требует громких фанфар — оно живёт в умении по-настоящему насладиться тем, что уже есть в твоих руках. Девятка Кубков — это тёплая благодарность за прожитый путь и вкус сегодняшнего вечера.",
        en: "Happiness requires no loud fanfare—it lives in the ability to truly savor what is already in your hands. The Nine of Cups is warm gratitude for the path walked and the taste of this very evening."
      },
      question: {
        ru: "Умеешь ли ты по-настоящему насладиться тем, что уже держишь в руках, с тихой благодарностью за прожитый путь?",
        en: "Can you truly savor what you already hold in your hands with quiet gratitude for the path you have walked?"
      }
    },
    "ten-of-cups": {
      description: {
        ru: "Высшая радость Кубков — это чувство настоящего дома и живой связи с теми, кто рядом. Десятка Кубков напоминает: когда в сердце мир и благодарность, свет над головой складывается в радугу.",
        en: "The highest joy of Cups is the feeling of a true home and living bond with those beside you. The Ten of Cups reminds you: when peace and gratitude live in the heart, the light overhead gathers into a rainbow."
      },
      question: {
        ru: "Что наполняет твоё сердце тем миром и благодарностью, от которых свет над головой складывается в радугу?",
        en: "What fills your heart with the peace and gratitude that turn the light overhead into a rainbow?"
      }
    },
    "page-of-cups": {
      description: {
        ru: "Вдохновение приходит туда, где нет бронежилета из цинизма. Паж Кубков напоминает: не бойся выглядеть наивным, когда мир предлагает тебе чудо — иногда самое важное начинается с тихого удивления.",
        en: "Inspiration arrives where there is no armor of cynicism. The Page of Cups reminds you: do not fear looking naive when the world offers you a wonder—sometimes what matters most begins with quiet astonishment."
      },
      question: {
        ru: "Готов ли ты снять броню цинизма и позволить себе тихое удивление, когда мир предлагает чудо?",
        en: "Are you ready to take off the armor of cynicism and allow yourself quiet astonishment when the world offers a wonder?"
      }
    },
    "knight-of-cups": {
      description: {
        ru: "Движение, в котором нет спешки и завоевания. Рыцарь Кубков не мчится в атаку — он спокойно идёт навстречу миру, неся полную золотую чашу так, чтобы не расплескать ни капли.",
        en: "Movement without haste or conquest. The Knight of Cups does not charge into battle—he walks calmly toward the world, carrying a full golden cup so as not to spill a single drop."
      },
      question: {
        ru: "Несёшь ли ты свою полную чашу навстречу миру бережно и без суеты, не расплескав ни капли?",
        en: "Are you carrying your full cup toward the world gently and without haste, without spilling a single drop?"
      }
    },
    "queen-of-cups": {
      description: {
        ru: "Настоящая эмпатия не тонет в чужих бурях — она становится тихой гаванью. Королева Кубков умеет слушать сердцем, не теряя собственной опоры, и щедро делится теплом с теми, кто рядом.",
        en: "True empathy does not drown in another’s storms—it becomes a quiet harbor. The Queen of Cups knows how to listen with the heart without losing her own ground, generously sharing warmth with those nearby."
      },
      question: {
        ru: "Умеешь ли ты слушать чужую бурю сердцем, оставаясь тихой гаванью и не теряя собственной опоры?",
        en: "Can you listen to another’s storm with your heart while remaining a quiet harbor and keeping your own ground?"
      }
    },
    "king-of-cups": {
      description: {
        ru: "Мудрость сердца — это способность оставаться спокойным, даже когда вокруг поднимается ветер. Король Кубков не подавляет чувства, а управляет ими с достоинством и щедростью, превращая опыт в опору для других.",
        en: "Wisdom of the heart is the ability to remain calm even when wind rises all around. The King of Cups does not suppress feelings, but guides them with dignity and generosity, turning experience into support for others."
      },
      question: {
        ru: "Сохраняешь ли ты спокойствие и достоинство сердца посреди ветра, превращая свой опыт в опору для других?",
        en: "Do you keep calm and dignity of heart amidst the wind, turning your experience into support for others?"
      }
    }
  };

  const cupsMeta = {
    element: { ru: "Вода", en: "Water" },
    direction: { ru: "Восток", en: "East" },
    season: { ru: "Весна", en: "Spring" },
    voice: {
      ru: "Живой диалог · ChatGPT, Gemini",
      en: "Live Dialogue · ChatGPT, Gemini"
    }
  };
  const pentaclesContent = {
    "ace-of-pentacles": {
      description: {
        ru: "Любой большой сад начинается с одного семени, а любое мастерство — с первого шага. Туз Пентаклей не обещает готового урожая без труда, но даёт самое главное — честную опору под ногами, чистое зерно в ладони и право начать своё дело прямо сейчас.",
        en: "Every great garden begins with a single seed, and every mastery with the first step. The Ace of Pentacles does not promise a harvest without labor, yet it offers what matters most: honest ground beneath your feet, pure grain in your palm, and the right to begin your work right now."
      },
      question: {
        ru: "Готов ли ты посадить чистое зерно своего дела прямо сейчас, опираясь на честную землю под ногами?",
        en: "Are you ready to plant the pure seed of your work right now, standing on honest ground beneath your feet?"
      }
    },
    "two-of-pentacles": {
      description: {
        ru: "Живое равновесие честного труда. Двойка Пентаклей — это не суета из последних сил, а спокойная уверенность мастера, который уже держит одно дело у сердца, а второе с улыбкой выносит на свет. Настоящее мастерство измеряется не тем, сколько задач ты схватил, а тем, как легко и достойно ты несёшь их вес.",
        en: "The living balance of honest work. The Two of Pentacles is not frantic scrambling, but the calm confidence of a maker who holds one task close to the heart while bringing the second into the light with a smile. True mastery is measured not by how many tasks you grab, but by how lightly and gracefully you carry their weight."
      },
      question: {
        ru: "Насколько легко и достойно ты несёшь вес тех дел, которые сейчас держишь в руках?",
        en: "How lightly and gracefully are you carrying the weight of the tasks currently in your hands?"
      }
    },
    "three-of-pentacles": {
      description: {
        ru: "Большое дело не строится в одиночку — оно рождается там, где встречаются разные руки, опыт и один общий замысел. Тройка Пентаклей — это честное артельное ремесло, уважение к таланту другого и тихая гордость от того, как под общим трудом камень, дерево и золото складываются в нечто большее, чем каждый мог бы сделать сам.",
        en: "Great work is never built alone—it is born where different hands, experiences, and a single shared design meet. The Three of Pentacles is honest guild craft, respect for another’s talent, and quiet pride in seeing stone, wood, and gold become something greater than any one person could create alone."
      },
      question: {
        ru: "С кем и в каком общем замысле твоё мастерство сложится в нечто большее, чем ты мог бы сделать в одиночку?",
        en: "With whom and in what shared design will your craft grow into something greater than you could build alone?"
      }
    },
    "four-of-pentacles": {
      description: {
        ru: "Когда ты заработал своё честным трудом, хочется сжать это в ладонях и никого не подпускать. Четвёрка Пентаклей не осуждает за бережливость, но напоминает о том, как важно не превратить разумную опору для дома в страх разжать пальцы.",
        en: "When you have earned what is yours through honest labor, it is natural to hold it tight and let no one near. The Four of Pentacles does not condemn thrift, yet it reminds you how vital it is not to turn a wise foundation for home into the fear of unclenching your fingers."
      },
      question: {
        ru: "Где проходит граница между разумной опорой, которую ты сохраняешь для дома, и страхом разжать пальцы, превращающим плоды труда в тяжёлую ношу?",
        en: "Where lies the line between a wise foundation kept for home and the fear of unclenching your fingers that turns the fruits of labor into a heavy burden?"
      }
    },
    "five-of-pentacles": {
      description: {
        ru: "Бывают осенние дни, когда силы на исходе, сумка пуста, а промозглый ветер заставляет опустить голову. Но Пятёрка Пентаклей — это не приговор безнадёжности, а напоминание: даже в самую трудную пору ты не один, а тепло и помощь часто ближе, чем кажется — нужно лишь поднять взгляд от мокрой дороги и постучать в освещённое окно.",
        en: "There are autumn days when strength runs low, the satchel is empty, and a chilly wind bows the head. Yet the Five of Pentacles is no sentence of hopelessness, but a reminder: even in the hardest season you are not alone, and warmth and help are often closer than they seem—you only need to lift your gaze from the wet road and knock at the lit window."
      },
      question: {
        ru: "Готов ли ты поднять взгляд от мокрой дороги и постучать в тёплое освещённое окно, которое уже рядом?",
        en: "Are you ready to lift your gaze from the wet road and knock at the warm, lit window already close by?"
      }
    },
    "six-of-pentacles": {
      description: {
        ru: "Достаток проверяется тем, умеешь ли ты разделить его без гордыни и счёта. Шестёрка Пентаклей — это честный круговорот труда и щедрости: когда у мастера-пекаря полна печь и полна ладонь, и он с открытым сердцем делится тёплым хлебом и равной долей золота с теми, кто пришёл с осенней дороги — не деля гостей на «важных» и «малых». Добро, отданное вовремя, всегда находит дорогу обратно.",
        en: "Abundance is tested by whether you can share it without pride or tally. The Six of Pentacles is an honest circle of labor and generosity: when the baker’s oven and palm are full, and with an open heart he shares warm bread and an equal measure of gold with travelers from the autumn road—dividing guests neither into “great” nor “small.” Kindness given in time always finds its way back."
      },
      question: {
        ru: "Умеешь ли ты разделить свой достаток с открытым сердцем — без гордыни, счёта и деления людей на «важных» и «малых»?",
        en: "Can you share your abundance with an open heart—without pride, tally, or dividing people into “great” and “small”?"
      }
    },
    "seven-of-pentacles": {
      description: {
        ru: "Плодам нужно время, чтобы налиться соком и светом — нельзя ускорить осень, дёргая дерево за ветви. Семёрка Пентаклей — это мудрая пауза садовника, который честно сделал свою работу, опёрся на лопату и спокойно смотрит, как зреет урожай. Доверяй тем корням, которые ты уже заложил, и дай времени довершить начатое.",
        en: "Fruits need time to fill with juice and light—you cannot hurry autumn by pulling at the branches. The Seven of Pentacles is the wise pause of a gardener who has done his honest work, leans on his spade, and calmly watches the harvest ripen. Trust the roots you have already laid, and let time complete what you began."
      },
      question: {
        ru: "Хватает ли тебе терпения доверять заложенным корням и дать времени спокойно довершить начатое?",
        en: "Do you have the patience to trust the roots you have laid and let time calmly complete what you began?"
      }
    },
    "eight-of-pentacles": {
      description: {
        ru: "Настоящее мастерство рождается не из вдохновения на один час, а из тихой, честной любви к своему ремеслу. Восьмёрка Пентаклей — это труд как покой: когда руки заняты делом, шум мира стихает, а каждый новый штрих резца ложится точнее предыдущего. Здесь человек не гонится за быстрой наградой — он просто делает свою работу так хорошо, как только умеет, и в этом обретает силу.",
        en: "True mastery is born not from an hour’s fleeting inspiration, but from a quiet, honest love for one’s craft. The Eight of Pentacles is labor as peace: when the hands are busy with work, the noise of the world fades and each new stroke of the chisel lands truer than the last. Here one chases no quick reward—one simply does the work as well as possible, and finds strength in that."
      },
      question: {
        ru: "В каком деле тихая, честная любовь к ремеслу без гонки за быстрой наградой вернёт тебе внутреннюю силу?",
        en: "In what work will quiet, honest love for your craft—without chasing quick reward—restore your inner strength?"
      }
    },
    "nine-of-pentacles": {
      description: {
        ru: "Высшая награда за честный труд — не праздность, а тихая, независимая свобода стоять на своей земле и знать: всё вокруг создано твоими руками. Девятка Пентаклей — это зрелый покой хозяйки, которой не нужно никому ничего доказывать; она сама вырастила свой сад, собрала урожай и теперь с достоинством принимает плоды своей силы, ума и терпения.",
        en: "The highest reward for honest work is not idleness, but the quiet, independent freedom of standing on your own land knowing everything around was created by your own hands. The Nine of Pentacles is the mature peace of a keeper who needs to prove nothing to anyone; she grew her own garden, gathered the harvest, and now receives with dignity the fruits of her strength, mind, and patience."
      },
      question: {
        ru: "Умеешь ли ты стоять на своей земле и с тихим достоинством принимать плоды собственной силы, ума и терпения?",
        en: "Can you stand on your own ground and receive with quiet dignity the fruits of your own strength, mind, and patience?"
      }
    },
    "ten-of-pentacles": {
      description: {
        ru: "Высшая полнота земного пути — когда плоды твоих рук становятся тёплым домом для тех, кто идёт следом. Десятка Пентаклей — это не сундук, запертый на замок, а живой семейный круг, ремесло, переданное детям, и тихая уверенность в завтрашнем дне: всё лучшее, что ты построил, вырастил и сберёг, пустило глубокие корни и продолжает жить в родных людях.",
        en: "The highest fullness of the earthly path is when the fruits of your hands become a warm home for those who follow. The Ten of Pentacles is not a locked chest, but a living family circle, a craft passed on, and quiet confidence in tomorrow: everything best you have built, grown, and kept has sunk deep roots and lives on in the people dear to you."
      },
      question: {
        ru: "Что из построенного, выращенного и сбережённого тобой пустило глубокие корни и станет тёплым домом для тех, кто идёт следом?",
        en: "What that you have built, grown, and kept has sunk deep roots to become a warm home for those who follow?"
      }
    },
    "page-of-pentacles": {
      description: {
        ru: "Большое дело начинается не с громких обещаний, а с честного ученичества и ясных, увлечённых глаз. Паж Пентаклей напоминает: не бойся быть новичком, когда держишь в руках свой первый замысел — иногда самый прочный успех вырастает из тихого восхищения тем, как устроен мир.",
        en: "A great endeavor begins not with loud promises, but with honest apprenticeship and clear, eager eyes. The Page of Pentacles reminds you: do not fear being a beginner when holding your first design—sometimes the most lasting success grows from quiet wonder at how the world is made."
      },
      question: {
        ru: "Не боишься ли ты быть новичком с ясными, увлечёнными глазами, держа в руках свой первый замысел?",
        en: "Are you unafraid to be a beginner with clear, eager eyes while holding your first design in your hands?"
      }
    },
    "knight-of-pentacles": {
      description: {
        ru: "Когда впереди туман и непонятно, куда сделать следующий шаг, не жди знака с неба — просто берись за своё дело и делай его на совесть. Рыцарь Пентаклей напоминает: неважно, какое именно ремесло или задачу ты держишь в руках — именно честный труд, терпение и ответственность за результат сами становятся тем светом, который прокладывает тебе дорогу и даёт твёрдую опору под ногами.",
        en: "When fog lies ahead and the next step seems unclear, do not wait for a sign from the sky—simply take up your work and do it conscientiously. The Knight of Pentacles reminds you: no matter what craft or task you hold, honest labor, patience, and responsibility for the outcome become the very light that clears your road and gives firm ground beneath your feet."
      },
      question: {
        ru: "Готов ли ты прямо сейчас взяться за своё дело на совесть, чтобы сам твой труд стал светом, прокладывающим дорогу сквозь туман?",
        en: "Are you ready to take up your work conscientiously right now so your labor itself becomes the light clearing your path through the fog?"
      }
    },
    "queen-of-pentacles": {
      description: {
        ru: "Высшая власть в мире земли принадлежит не тому, кто унаследовал чужое богатство, а тому, кто вырастил, построил и создал всё сам — и от этого умеет делиться от чистого сердца. Королева Пентаклей — это мудрая, сильная женщина-труженица, прошедшая весь путь мастерства своими руками: она знает цену каждому плоду и каждой монете, поэтому её дом всегда открыт, стол полон, а щедрость не истощает её, потому что опирается на собственную силу.",
        en: "True sovereignty in the realm of earth belongs not to one who inherited another’s wealth, but to one who grew, built, and created everything herself—and therefore knows how to share from a pure heart. The Queen of Pentacles is a wise, strong woman of craft who walked the entire path with her own hands: knowing the worth of every fruit and every coin, her home is always open, her table full, and her generosity never depletes her because it rests on her own strength."
      },
      question: {
        ru: "Кого согреет твой открытый дом и щедрость от чистого сердца, опирающаяся на твою собственную силу?",
        en: "Whom will your open home and pure-hearted generosity warm, resting as they do on your own strength?"
      }
    },
    "king-of-pentacles": {
      description: {
        ru: "Высшая зрелость в мире земли — это не власть ради власти, а спокойная сила человека, который сам прошёл путь от первого шага до большого дела, построил надёжный дом для многих и отвечает за каждое своё слово. Король Пентаклей напоминает: истинный хозяин своей жизни не суетится и не хвастает богатством — он умеет превращать замыслы в прочную реальность, защищать тех, кто рядом, и оставлять после себя плодородную, живую землю.",
        en: "True maturity in the realm of earth is not power for its own sake, but the calm strength of one who walked the road from the first step to a great work, built a reliable home for many, and answers for every word. The King of Pentacles reminds you: the true master of his life neither rushes nor boasts of wealth—he turns designs into lasting reality, protects those beside him, and leaves fertile, living earth behind."
      },
      question: {
        ru: "Какую прочную реальность ты выстраиваешь сегодня, оставляя после себя плодородную, живую землю для тех, кто рядом?",
        en: "What lasting reality are you building today, leaving fertile, living earth behind for those beside you?"
      }
    }
  };

  const pentaclesMeta = {
    element: { ru: "Земля", en: "Earth" },
    direction: { ru: "Запад", en: "West" },
    season: { ru: "Осень", en: "Autumn" },
    voice: {
      ru: "Живой диалог · ChatGPT, Gemini",
      en: "Live Dialogue · ChatGPT, Gemini"
    }
  };
    const wandsContent = {
    "ace-of-wands": {
      description: {
        ru: "Всякое большое приключение начинается не с готового расчёта, а с внезапной искры внутри — того самого живого толчка, когда сердце вдруг загорается и говорит: «Пора!». Туз Жезлов напоминает: жизнь не ждёт, пока исчезнут все сомнения и страхи; лови этот первый жар прямо сейчас, бери свой посох и делай шаг навстречу ветру, пока внутри горит смелость начинать с нуля.",
        en: "Every great adventure begins not with a finished calculation, but with a sudden spark within—that living pulse when the heart catches fire and says, “Now!” The Ace of Wands reminds you: life does not wait for all doubts and fears to vanish; catch this first heat right now, take up your staff, and step into the wind while the courage to begin from scratch burns inside."
      },
      question: {
        ru: "Готов ли ты шагнуть навстречу ветру прямо сейчас, не дожидаясь, пока исчезнут все сомнения?",
        en: "Are you ready to step into the wind right now without waiting for every doubt to vanish?"
      }
    },
    "two-of-wands": {
      description: {
        ru: "Ты уже стоишь на высоте и видишь перед собой весь мир, но в руках у тебя по-прежнему два выбора: остаться в привычной, безопасной гавани или шагнуть за край знакомой карты. Двойка Жезлов напоминает: настоящий путь начинается не тогда, когда ты долго смотришь вдаль и взвешиваешь шансы, а в ту секунду, когда ты принимаешь решение и выбираешь свой горизонт.",
        en: "You already stand on high ground and see the whole world before you, yet two choices still rest in your hands: remain in a familiar, safe harbor or step beyond the edge of the known map. The Two of Wands reminds you: the true journey begins not while gazing into the distance weighing odds, but in the very second you decide and choose your horizon."
      },
      question: {
        ru: "Что ты выберешь: остаться в привычной гавани или шагнуть за край знакомой карты?",
        en: "What will you choose: staying in a familiar harbor or stepping beyond the edge of the known map?"
      }
    },
    "three-of-wands": {
      description: {
        ru: "Твоя смелость уже пустила первые корни: ты отправил свои замыслы и гонцов в большой мир и теперь спокойно сидишь на перекрёстке дорог, наблюдая, как ветер несёт их к цели. Тройка Жезлов напоминает: не суетись и не дёргай судьбу за рукав — ты сделал свой ход честно, теперь дай миру ответить и смотри на горизонт широко, с тихой уверенностью человека, который знает цену своему замыслу.",
        en: "Your courage has already taken its first roots: you have sent your plans and messengers out into the wide world and now sit calmly at the crossroads, watching the wind carry them toward their mark. The Three of Wands reminds you: do not fret or tug at fate’s sleeve—you made your move honestly, now let the world answer and look broadly to the horizon with the quiet confidence of one who knows the worth of their vision."
      },
      question: {
        ru: "Умеешь ли ты спокойно ждать ветра перемен, не дёргая судьбу за рукав после того, как ход уже сделан?",
        en: "Can you calmly await the wind of change without tugging at fate’s sleeve once your move is made?"
      }
    },
    "four-of-wands": {
      description: {
        ru: "Победа и свобода ничего не стоят, если их не с кем разделить. Четвёрка Жезлов — это встреча путников с четырёх разных дорог у одного костра: момент, когда ты позволяешь себе выдохнуть, воткнуть посох в землю и сесть у огня с теми, кто тоже идёт своей дорогой. Здесь не нужно ничего доказывать и никуда бежать: разные люди, разные судьбы, но один тёплый огонь, на который можно опереться.",
        en: "Victory and freedom mean little if there is no one to share them with. The Four of Wands is the gathering of travelers from four different roads around a single campfire—a moment to exhale, plant your staff in the earth, and sit by the fire with others walking their own paths. Here nothing needs proving and nowhere needs rushing: different people, different fates, yet one warm flame to lean on."
      },
      question: {
        ru: "Позволяешь ли ты себе остановиться у общего костра и разделить тепло с теми, кто идёт рядом?",
        en: "Do you allow yourself to pause by the shared campfire and share warmth with those walking beside you?"
      }
    },
    "five-of-wands": {
      description: {
        ru: "Когда за одним костром собираются равные по силе характеры, спор неизбежен — у каждого свой корабль за спиной, свой опыт и свой взгляд на карту. Пятёрка Жезлов напоминает: не бойся жара разногласий и честного столкновения мнений. Это не вражда на уничтожение, а живой совет равных, в котором отсекаются слабые решения, рождается верный курс и закаляется твой собственный характер.",
        en: "When characters equal in strength gather around one fire, debate is inevitable—each brings their own ship, experience, and reading of the map. The Five of Wands reminds you: do not fear the heat of disagreement and an honest clash of views. This is not hostility meant to destroy, but a living council of equals where weak choices fall away, the truest course is forged, and your own character is tempered."
      },
      question: {
        ru: "Готов ли ты войти в честный спор равных, чтобы отсечь слабые решения и найти верный курс?",
        en: "Are you ready to enter an honest debate among equals to cut away weak choices and find the truest course?"
      }
    },
    "six-of-wands": {
      description: {
        ru: "После споров и риска ты сделал свой ход и вернулся с победой. Шестёрка Жезлов — это момент открытого признания, когда твоя смелость приносит зримый плод, а люди вокруг разделяют твою радость. Но главный урок карты в том, чтобы держать голову ясной: венок победителя греет лишь того, кто помнит, ради чего зажигал свой факел, и делит успех с теми, кто шёл рядом.",
        en: "After debate and risk, you made your move and returned victorious. The Six of Wands is a moment of open recognition when your courage bears visible fruit and those around share your joy. Yet the card’s deeper lesson is to keep a clear head: the victor’s wreath warms only the one who remembers why they lit their torch and shares success with those who walked beside them."
      },
      question: {
        ru: "Помнишь ли ты, ради чего зажигал свой факел, и с кем разделишь свет этой победы?",
        en: "Do you remember why you first lit your torch, and with whom will you share the light of this victory?"
      }
    },
    "seven-of-wands": {
      description: {
        ru: "Когда ты поднимаешься выше остальных, всегда находятся те, кто хочет потеснить тебя, потянуть за край плаща или сбить с выбранного курса. Семёрка Жезлов напоминает: настоящая сила не суетится и не кричит. Ты уже заслужил свою высоту — просто встань твёрдо, упри свой закалённый посох в камень и держи выбранный рубеж спокойно. У тебя есть ясность, опыт и преимущество высоты, а значит, тебе не нужно никому ничего доказывать — достаточно не отступать от своего выбора.",
        en: "When you climb higher than the rest, there are always those who try to crowd you, tug at your cloak, or knock you off course. The Seven of Wands reminds you: true strength neither panics nor shouts. You have already earned your high ground—simply stand firm, plant your tempered staff into the stone, and hold your chosen line calmly. You hold clarity, experience, and the vantage of height, so you need prove nothing to anyone—only hold fast to your choice."
      },
      question: {
        ru: "Готов ли ты спокойно и твёрдо защищать свою высоту и свой путь, даже когда стоишь один против ветра?",
        en: "Are you ready to calmly and firmly defend your high ground and your path, even when standing alone against the wind?"
      }
    },
          "eight-of-wands": {
      description: {
        ru: "Когда туман сомнений рассеялся, а высота удержана, мир сам подхватывает тебя попутным ветром. Восьмёрка Жезлов — это момент чистого ускорения, когда твои замыслы, вести и действия летят прямо к цели без преград на пути. Не пытайся тормозить или всё контролировать из страха: расправь паруса, доверься потоку и лети в такт собственному огню — сейчас скорость и ясность работают на тебя.",
        en: "Once the fog of doubt clears and the high ground is held, the world itself catches you in a tailwind. The Eight of Wands is a moment of pure acceleration when your plans, news, and actions fly straight to their mark with no obstacles in the way. Do not brake or over-control out of fear: spread your sails, trust the current, and move in rhythm with your own fire—speed and clarity are on your side now."
      },
      question: {
        ru: "Хватит ли тебе смелости расправить паруса и довериться попутному ветру, не пытаясь всё удержать в кулаке?",
        en: "Have you the courage to spread your sails and trust the tailwind instead of holding everything in a closed fist?"
      }
    },
    "nine-of-wands": {
      description: {
        ru: "За плечами уже штормы, ссадины и долгий переход, и сил, кажется, осталось только на последний выдох. Девятка Жезлов напоминает: ты зашёл так далеко не для того, чтобы сдаться в двух шагах от рассвета. Даже если ты устал и настороже, твой внутренний огонь не погас — упрись в свой закалённый посох, выпрями спину и держи свой рубеж до конца. Твоя выдержка и верность себе — главный щит перед финальным рывком.",
        en: "Storms, scrapes, and a long crossing already lie behind you, and strength seems down to its final breath. The Nine of Wands reminds you: you have come this far not to surrender two steps before dawn. Even if you are weary and on guard, your inner fire has not gone out—lean on your tempered staff, straighten your back, and hold your line to the end. Your endurance and fidelity to yourself are your strongest shield before the final push."
      },
      question: {
        ru: "Устоишь ли ты на своём рубеже до рассвета, опираясь на закалённый опыт и неугасимый огонь внутри?",
        en: "Will you hold your line until dawn, leaning on your tempered experience and the unquenchable fire within?"
      }
    },
    "ten-of-wands": {
      description: {
        ru: "Когда ты по-настоящему загорелся большим делом, легко взвалить на плечи всё сразу — и свою цель, и чужие бумаги, и бесконечные ожидания всех вокруг. Десятка Жезлов напоминает: ты уже довёл это дело до самых ворот, до порога отстроенного дома. Истинная сила огня не в том, чтобы надорваться под чужим грузом, а в том, чтобы донести главное и вовремя освободить руки.",
        en: "When you truly catch fire with a great endeavor, it is easy to hoist everything onto your shoulders at once—your own goal, other people’s papers, and everyone’s endless expectations. The Ten of Wands reminds you: you have already carried the work to the very gates, to the threshold of the finished house. The true strength of fire is not breaking under someone else’s load, but carrying what matters most and freeing your hands in time."
      },
      question: {
        ru: "Что из этой ноши действительно твоё, а что пора с облегчением сложить у самого порога?",
        en: "What in this load is truly yours, and what is ready to be laid down with relief right at the threshold?"
      }
    },
    "page-of-wands": {
      description: {
        ru: "Пройдя через бури, сомнения и тяжесть чужих ожиданий, легко зачерстветь и устать от мира. Но Паж Жезлов открывает высшую ступень огня как чудо второго рождения: это способность сбросить груз прошлого, снова присесть у живого костра на рассвете и смотреть на открытый мир с чистым сердцем, нерастраченным любопытством и светлой улыбкой. Карта напоминает: настоящая зрелость не в тяжести лица, а в умении сохранить внутри себя живую искру, которой снова хочется пробовать, удивляться и идти вперёд.",
        en: "Having walked through storms, doubts, and the weight of others’ expectations, it is easy to grow hardened and weary of the world. Yet the Page of Wands opens the higher stage of fire as the miracle of a second birth: the ability to drop the weight of the past, sit once more by a living campfire at dawn, and look upon the open world with a pure heart, unspent curiosity, and a bright smile. True maturity lies not in a heavy face, but in keeping alive the spark that still longs to explore, wonder, and step forward."
      },
      question: {
        ru: "Сохранил ли ты после всех пройденных дорог лёгкость чистого сердца и живое любопытство к миру?",
        en: "After all the roads you have walked, have you kept the lightness of a pure heart and living curiosity toward the world?"
      }
    },
    "knight-of-wands": {
      description: {
        ru: "Рыцарь Жезлов — это живая лавина решимости, когда раздумья закончены, поводья отпущены, а впереди лежит открытая дорога без страховки. Карта напоминает: великие перемены не начинаются с идеального расчёта — они начинаются с горящего сердца, которое готово прыгнуть в седло, взять преграду с ходу и пробить стену инерции. Действуй смело, быстро и страстно, но крепко держи поводья в руке, чтобы твой огонь освещал путь вперёд, а не сжигал мосты за спиной.",
        en: "The Knight of Wands is a living avalanche of resolve when hesitation is over, the reins are loosed, and an open road lies ahead without a safety net. Great change begins not with a flawless calculation, but with a burning heart ready to leap into the saddle, clear obstacles in stride, and break through the wall of inertia. Act boldly, swiftly, and passionately, yet keep a firm grip on the reins so your fire lights the road ahead rather than burning bridges behind."
      },
      question: {
        ru: "Хватит ли тебе твёрдости удержать поводья на полном скаку, чтобы твой огонь освещал путь, а не сжигал мосты?",
        en: "Have you the steadiness to hold the reins at full gallop so your fire lights the way rather than burning bridges behind?"
      }
    },
    "queen-of-wands": {
      description: {
        ru: "Яркая, живая, притягательная женщина-странница и вдохновительница, в чьих руках кованый жезл горит ровным солнечным светом. Она никому ничего не доказывает — она просто живёт в полную силу, зажигая сердца вокруг своим теплом и свободой.",
        en: "A radiant, vibrant, magnetic wanderer and muse in whose hands the forged wand burns with steady solar light. She proves nothing to anyone—she simply lives at full strength, kindling the hearts around her with her warmth and freedom."
      },
      question: {
        ru: "Кого и что вокруг тебя согреет и зажжёт твой живой солнечный огонь прямо сейчас?",
        en: "Whom and what around you will your living solar fire warm and kindle right now?"
      }
    },
    "king-of-wands": {
      description: {
        ru: "Зрелый первопроходец и вождь экспедиций, который превратил юношеский азарт в мудрую, созидательную волю. Он видит картину целиком, умеет вести за собой людей и держит в руке вечное солнце, не обжигая никого вокруг.",
        en: "A mature trailblazer and leader of expeditions who has forged youthful daring into wise, creative will. He sees the whole horizon, knows how to lead others forward, and holds an eternal sun in his hand without scorching anyone around."
      },
      question: {
        ru: "Как ты распоряжаешься своим огнём на вершине: освещаешь путь тем, кто идёт следом, или жжёшь впустую?",
        en: "How do you wield your fire at the summit: lighting the path for those who follow, or burning in vain?"
      }
    }
  };

  const wandsMeta = {
    element: { ru: "Огонь", en: "Fire" },
    direction: { ru: "Юг", en: "South" },
    season: { ru: "Лето", en: "Summer" },
    voice: {
      ru: "Живой диалог · ChatGPT, Gemini",
      en: "Live Dialogue · ChatGPT, Gemini"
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
      const pentacleData = suit.id === "pentacles" ? pentaclesContent[id] : null;
      const cupData = suit.id === "cups" ? cupsContent[id] : null;

      const authoredData = swordData || pentacleData || cupData;
      const authoredMeta = swordData
        ? swordsMeta
        : pentacleData
          ? pentaclesMeta
          : cupData
            ? cupsMeta
            : null;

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
        description: authoredData?.description || AUTHORED_DESCRIPTIONS[id] || makePlaceholderDescription(en, ru, `${suit.en} Minor Arcana`, `Младший Аркан масти ${suit.ru}`),
        ...(authoredData ? {
        question: authoredData.question,
        ...authoredMeta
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
