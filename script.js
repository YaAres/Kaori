// ==========================================
// KAORI — Романтическое приключение для Евы
// ==========================================

const app = document.getElementById("app");

let currentQuestion = 0;
let selectedAnswers = [];
let constellationProgress = 0;
let alchemistProgress = 0;
let foundHeart = false;
let heartPosition = 4;
let openedTiles = [];
let thinkButtonDodges = 0;

const questions = [
    {
        text: "Если бы мы встретились в другой вселенной, ты бы снова меня нашла?",
        options: [
            "Конечно. Даже среди миллиарда звёзд ❤️",
            "Только если бы у тебя были суперсилы!",
            "Я бы тебя сама отыскала"
        ],
        reaction: "Кажется, даже разные вселенные не способны нас запутать..."
    },
    {
        text: "Если бы мы были героями RPG, кем бы мы стали?",
        options: [
            "Магом и хранительницей магии",
            "Воином и его принцессой",
            "Виспом и Рубиком!"
        ],
        reaction: "Главное, чтобы мы всегда были в одной команде."
    },
    {
        text: "Кто первым начинает скучать, если мы не общаемся пять минут?",
        options: [
            "Ты, даже не сомневаюсь!",
            "Я. Но никому не говори...",
            "Мы оба, и это очевидно"
        ],
        reaction: "Пять минут без тебя — почти целая вечность."
    },
    {
        text: "Если бы наша история была фильмом, какой жанр подошёл бы лучше?",
        options: [
            "Романтическое фэнтези",
            "Космическое приключение",
            "Комедия с очень счастливым концом"
        ],
        reaction: "Какой бы ни был жанр, я хочу увидеть все наши серии."
    },
    {
        text: "Что бы ты выбрала для нашего идеального вечера?",
        options: [
            "Разговоры обо всём на свете",
            "Пианино, звёзды и уют",
            "Просто быть рядом"
        ],
        reaction: "Иногда самые простые моменты становятся самыми дорогими."
    },
    {
        text: "А теперь самый важный вопрос...",
        options: [
            "Я готова узнать!",
            "Мне уже немного интересно...",
            "Так, что ты задумал? 👀"
        ],
        reaction: "Тогда пора перейти к последнему испытанию."
    }
];

const reactions = [
    "Даже галактики могут позавидовать такой связи.",
    "Маленькая подсказка: мне нравится ход твоих мыслей.",
    "Запоминаю. Это может пригодиться в нашей следующей главе."
];

// ==========================================
// ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// ==========================================

function render(content) {
    app.innerHTML = content;
    window.scrollTo(0, 0);
}

function restartGame() {
    currentQuestion = 0;
    selectedAnswers = [];
    constellationProgress = 0;
    foundHeart = false;
    openedTiles = [];
    startGame();
}

// ==========================================
// ЭКРАН 1 — ВСТУПЛЕНИЕ
// ==========================================


function startGame() {
    render(`
        <section class="screen intro-screen">

            <div class="eyebrow">A LITTLE ADVENTURE FOR YOU</div>

            <div class="oracle-guide">
                <div class="oracle-symbol">☯</div>
                <div class="oracle-name">THE ORACLE</div>
                <p class="oracle-quote">
    «Эх, жаль, что вы не можете заглянуть в будущее.
    Посмеялись бы вместе над тем, что вас там ждёт...
    Хотя, пожалуй, это уже слишком очевидный намёк
    на ваше совместное будущее».
</p>
            </div>

            <div class="magic-symbol">✧</div>

            <h1 class="main-title">
                Операция:<br>
                <span>сердце принцессы</span>
            </h1>

            <p class="description">
                Привет, Ева.<br>
                Где-то среди бесконечных звёзд
                для тебя приготовлено маленькое приключение.
            </p>

            <p class="muted-text">
                Несколько испытаний. Немного магии.
                И кое-что, что я давно хотел тебе сказать.
            </p>

            <button class="primary-button" onclick="beginQuestions()">
                Начать приключение <span>→</span>
            </button>

            <div class="bottom-note">MADE WITH LOVE · JUST FOR YOU</div>
        </section>
    `);
}


// ==========================================
// ЭКРАН 2 — ВОПРОСЫ
// ==========================================

function beginQuestions() {
    currentQuestion = 0;
    selectedAnswers = [];
    showQuestion();
}

function showQuestion() {
    if (currentQuestion >= questions.length) {
        showConstellationGame();
        return;
    }

    const question = questions[currentQuestion];
    const progress = Math.round(
        (currentQuestion / questions.length) * 100
    );

    render(`
        <section class="screen quiz-screen">
            <div class="eyebrow">CHAPTER I · THE QUESTIONS</div>

            <div class="progress-info">
                <span>Испытание ${currentQuestion + 1} из ${questions.length}</span>
                <span>${progress}%</span>
            </div>

            <div class="progress-track">
                <div class="progress-fill" style="width:${progress}%"></div>
            </div>

            <div class="question-card">
                <div class="question-number">✧ ${String(currentQuestion + 1).padStart(2, "0")} ✧</div>

                <h2 class="question-title">${question.text}</h2>

                <div class="answer-list">
                    ${question.options.map((option, index) => `
                        <button class="answer-button"
                            onclick="selectAnswer(${index})">
                            <span class="answer-marker">${String.fromCharCode(65 + index)}</span>
                            <span>${option}</span>
                        </button>
                    `).join("")}
                </div>
            </div>

            <div class="bottom-note">EVERY ANSWER IS A LITTLE PIECE OF MAGIC</div>
        </section>
    `);
}

function selectAnswer(index) {
    const question = questions[currentQuestion];

    selectedAnswers.push({
        question: question.text,
        answer: question.options[index]
    });

    const reaction = currentQuestion === questions.length - 1
        ? question.reaction
        : reactions[Math.floor(Math.random() * reactions.length)];

    render(`
        <section class="screen reaction-screen">
            <div class="magic-symbol">✧</div>

            <div class="eyebrow">YOUR ANSWER HAS BEEN RECORDED</div>

            <h2 class="reaction-title">Какой интересный выбор...</h2>

            <p class="description">${reaction}</p>

            <button class="primary-button" onclick="continueQuestions()">
                Продолжить <span>→</span>
            </button>
        </section>
    `);
}

function continueQuestions() {
    currentQuestion++;
    showQuestion();
}

// ==========================================
// МИНИ-ИГРА 1 — СОЗВЕЗДИЕ
// ==========================================



function showConstellationGame() {
    constellationProgress = 0;

    render(`
        <section class="screen mini-game-screen">
            <div class="eyebrow">CHAPTER II · THE CONSTELLATION</div>

            <div class="magic-symbol">✧</div>

            <h2 class="section-title">Собери наше созвездие</h2>

            <p class="description">
                Зажги пять звёзд, чтобы открыть путь дальше.
            </p>

            <div class="constellation-layout">

                <div class="sf-character-panel" id="sfPanel">
                    <img
                        src="shadow-fiend.png"
                        class="sf-arcana-image"
                        alt="Shadow Fiend Arcana">

                    <div class="sf-dialogue">
                        <div class="sf-name">SHADOW FIEND</div>
                        <p class="sf-quote" id="sfQuote">
                            «Посмотрим, кто осмелится потревожить мои души...»
                        </p>
                    </div>
                </div>

                <div class="star-game">
                    <div class="star-instruction" id="starInstruction">
                        Найди звёзды по порядку: 1 → 2 → 3 → 4 → 5
                    </div>

                    <div class="star-grid">
                        ${[1, 2, 3, 4, 5].map(number => `
                            <button
                                class="star-button"
                                id="star-${number}"
                                onclick="clickStar(${number})">
                                ✦
                            </button>
                        `).join("")}
                    </div>

<div class="evulya-constellation" id="evulyaConstellation">
    Евуля
</div>

                    <div class="game-counter" id="starCounter">
                        Зажжено звёзд: 0 / 5
                    </div>
                </div>

            </div>

            <div class="bottom-note">SOULS WILL FEED THE FLAME</div>
        </section>
    `);
}



function clickStar(number) {
    // Показываем Shadow Fiend при самом первом клике
    const sfPanel = document.getElementById("sfPanel");

    if (sfPanel) {
        sfPanel.classList.add("sf-visible");
    }

    if (number <= constellationProgress) return;

    const quote = document.getElementById("sfQuote");
    const instruction = document.getElementById("starInstruction");

    if (number === constellationProgress + 1) {
        constellationProgress++;

        const star = document.getElementById(`star-${number}`);
        star.classList.add("star-active");
        star.innerHTML = "★";

        document.getElementById("starCounter").textContent =
            `Зажжено звёзд: ${constellationProgress} / 5`;

        const sfQuotes = [
            "«Первая душа... неплохо, смертная».",
            "«Хм. Ты оказалась настойчивее, чем я думал».",
            "«Три души! Моя сила возвращается».",
            "«Ещё немного. Не заставляй меня ждать».",
            "REQUIEM OF СПАЛАХУЙКА!!! 💀🔥"
        ];

        quote.textContent = sfQuotes[constellationProgress - 1];

        if (constellationProgress === 5) {
    instruction.textContent =
        "Все души собраны! ZXC Король доволен.";

    const evulya = document.getElementById("evulyaConstellation");

    if (evulya) {
        evulya.classList.add("evulya-visible");
    }

    setTimeout(showAlchemistGame, 4500);
}
    } else {
        instruction.textContent =
            "Не торопись, смертная. Ищи по порядку!";

        quote.textContent =
            "«Ха! Даже души не собираются в случайном порядке».";
    }
}


// ==========================================
// МИНИ-ИГРА 2 — ПОИСК СЕРДЦА
// ==========================================

function showHeartGame() {
    heartPosition = Math.floor(Math.random() * 9);
    openedTiles = [];
    foundHeart = false;

    render(`
        <section class="screen mini-game-screen">
            <div class="eyebrow">CHAPTER III · THE LOST ARTIFACT</div>

            <div class="magic-symbol">♡</div>

            <h2 class="section-title">Найди потерянное сердце</h2>

            <p class="description">
                Где-то среди этих девяти артефактов
                спрятано кое-что особенное.
            </p>

            <div class="heart-grid">
                ${Array.from({ length: 9 }, (_, index) => `
                    <button
                        class="artifact-button"
                        id="artifact-${index}"
                        onclick="openArtifact(${index})">
                        ?
                    </button>
                `).join("")}
            </div>

            <div class="game-counter" id="artifactMessage">
                Найди спрятанное сердце ❤️
            </div>

            <div class="bottom-note">SOME THINGS ARE WORTH FINDING</div>
        </section>
    `);
}

function openArtifact(index) {
    if (openedTiles.includes(index) || foundHeart) return;

    openedTiles.push(index);

    const tile = document.getElementById(`artifact-${index}`);

    if (index === heartPosition) {
        foundHeart = true;
        tile.innerHTML = "❤️";
        tile.classList.add("artifact-found");

        document.getElementById("artifactMessage").textContent =
            "Ты нашла самое ценное сокровище!";

        setTimeout(showSecretMessage, 1600);
    } else {
        tile.innerHTML = "✧";
        tile.classList.add("artifact-empty");

        document.getElementById("artifactMessage").textContent =
            "Здесь только немного магии. Ищи дальше!";
    }
}

// ==========================================
// ЭКРАН 3 — СЕКРЕТНОЕ ПИСЬМО
// ==========================================

function showSecretMessage() {
    render(`
        <section class="screen letter-screen">
            <div class="eyebrow">CHAPTER IV · A SECRET MESSAGE</div>

            <div class="letter-icon">✉</div>

            <h2 class="section-title">Одно письмо для тебя</h2>

            <p class="description">
                Все испытания пройдены.
                Созвездие собрано.
                Потерянное сердце найдено.
            </p>

            <p class="muted-text">
                Но впереди ещё кое-что.
                Кажется, пришло время открыть письмо...
            </p>

            <button class="primary-button" onclick="openLetter()">
                Открыть письмо <span>♡</span>
            </button>
        </section>
    `);
}

function openLetter() {
    render(`
        <section class="screen letter-screen">
            <div class="eyebrow">A LETTER FROM ME TO YOU</div>

            <div class="letter-paper">
                <div class="letter-decoration">✧</div>

                <h2>Моя дорогая Ева...</h2>

                <p>
                    Знаешь, я мог бы бесконечно придумывать
                    вопросы, проходить с тобой испытания
                    и создавать целые вселенные.
                </p>

                <p>
                    Но иногда даже самых красивых слов
                    недостаточно, чтобы передать то,
                    насколько человек тебе дорог.
                </p>

                <p>
                    Я хочу, чтобы впереди у нас было
                    ещё много историй, приключений,
                    смешных моментов и воспоминаний.
                </p>

                <p class="letter-signature">
                    С любовью,<br>
                    твой Тёмик ❤️
                </p>
            </div>

            <button class="primary-button" onclick="showFinalScreen()">
                Последний вопрос <span>→</span>
            </button>
        </section>
    `);
}

// ==========================================
// ЭКРАН 4 — ПРЕДЛОЖЕНИЕ
// ==========================================


function showFinalScreen() {
    render(`
        <section class="screen final-screen">
            <div class="eyebrow">THE FINAL CHAPTER</div>

            <div class="final-heart">♡</div>

            <h1 class="final-title">
                Ева, у меня<br>
                есть вопрос...
            </h1>

            <p class="final-message">
                Я хочу быть не просто человеком,
                с которым ты переписываешься,
                смеёшься и делишься своими днями.
            </p>

            <p class="final-message">
                Я хочу быть твоим человеком.
                Создавать с тобой воспоминания,
                переживать трудности, радоваться мелочам
                и продолжать нашу историю.
            </p>

            <button class="primary-button"
                onclick="showProposalScreen()">
                Продолжить
            </button>

            <div class="bottom-note">OUR STORY IS STILL BEING WRITTEN</div>
        </section>
    `);
}


// ==========================================
// ФИНАЛЬНЫЙ ОТВЕТ
// ==========================================
function dodgeThinkButton() {
    const button = document.querySelector(".think-button");

    if (!button || thinkButtonDodges >= 2) return;

    thinkButtonDodges++;

    const x = thinkButtonDodges === 1 ? 160 : -170;
    const y = thinkButtonDodges === 1 ? -70 : 80;

    button.style.transform = `translate(${x}px, ${y}px)`;
}

function showProposalScreen() {
    thinkButtonDodges = 0;

    render(`
        <section class="screen final-screen">
            <div class="eyebrow">THE FINAL CHAPTER</div>

            <div class="final-heart">♡</div>

            <h1 class="final-title">
                Ева...
            </h1>

            <h2 class="proposal-question">
                <span style="animation-delay: 0s">Ты</span>
                <span style="animation-delay: 1.2s">согласна</span>
                <span style="animation-delay: 2.4s">стать</span>
                <span style="animation-delay: 3.6s">моей</span>
                <span style="animation-delay: 4.8s">девушкой?</span>
            </h2>

            <div class="final-buttons">
                <button class="primary-button yes-button"
                    onclick="conclude('yes')">
                    Да ❤️
                </button>

                <button class="secondary-button think-button"
                    onmouseenter="dodgeThinkButton()"
                    onclick="conclude('think')">
                    Мне нужно подумать
                </button>
            </div>

            <div class="bottom-note">OUR STORY IS STILL BEING WRITTEN</div>
        </section>
    `);
}

function conclude(response) {
    if (response === "yes") {
        render(`
            <section class="screen celebration-screen">
                <div class="eyebrow">A NEW CHAPTER BEGINS</div>

                <div class="celebration-heart">❤️</div>

                <h1 class="main-title">
                    Это только<br>
                    <span>начало...</span>
                </h1>

                <p class="description">
                    Ева, спасибо, что ты есть в моей жизни.
                    Пусть впереди нас ждёт ещё множество
                    прекрасных историй.
                </p>

                <div class="celebration-message">
                    Я тебя люблю ❤️
                </div>

                <button class="secondary-button" onclick="restartGame()">
                    Пройти приключение ещё раз
                </button>
            </section>
        `);

        createConfetti();
    } else {
        render(`
            <section class="screen reaction-screen">
                <div class="magic-symbol">♡</div>

                <h2 class="section-title">Всё хорошо, принцесса.</h2>

                <p class="description">
                    Я не хочу торопить тебя.
                    Мне важно, чтобы ты ответила так,
                    как действительно чувствуешь.
                </p>

                <p class="muted-text">
                    Какой бы ни был твой ответ,
                    спасибо, что прошла это приключение.
                </p>

                <button class="secondary-button" onclick="restartGame()">
                    Вернуться к началу
                </button>
            </section>
        `);
    }
}

// ==========================================
// КОНФЕТТИ ДЛЯ ПРАЗДНИЧНОГО ФИНАЛА
// ==========================================

function createConfetti() {
    const symbols = ["❤️", "✨", "💜", "✦", "♡"];

    for (let i = 0; i < 45; i++) {
        const particle = document.createElement("div");

        particle.className = "confetti-particle";
        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.left = Math.random() * 100 + "vw";
        particle.style.animationDelay = Math.random() * 3 + "s";
        particle.style.animationDuration =
            (3 + Math.random() * 4) + "s";

        document.body.appendChild(particle);

        setTimeout(() => particle.remove(), 8000);
    }
}

// ==========================================
// ЗАПУСК
// ==========================================

function showAlchemistGame() {
    alchemistProgress = 0;

    const elements = [
        { number: 53, symbol: "I", name: "Йод" },
        { number: 3, symbol: "Li", name: "Литий" },
        { number: 8, symbol: "O", name: "Кислород" },
        { number: 23, symbol: "V", name: "Ванадий" },
        { number: 68, symbol: "Er", name: "Эрбий" },
        { number: 39, symbol: "Y", name: "Иттрий" },
        { number: 8, symbol: "O", name: "Кислород" },
        { number: 92, symbol: "U", name: "Уран" }
    ];

    render(`
        <section class="screen mini-game-screen">
            <div class="eyebrow">CHAPTER IV · THE ALCHEMIST'S CODE</div>

            <div class="magic-symbol">⚗</div>

            <h2 class="section-title">Тайна древних алхимиков</h2>

            <p class="description">
            Дура, расшифруй послание.
            </p>

            <div class="alchemist-card">
                <div class="alchemist-number" id="alchemistNumber">
                    53
                </div>

                <div class="alchemist-label">???</div>

                <input
                    type="text"
                    id="elementAnswer"
                    class="alchemist-input"
                    placeholder="Символ элемента..."
                    autocomplete="off"
                    maxlength="2"
                >

                <button class="primary-button" onclick="checkAlchemistAnswer()">
    Проверить
</button>

                <p id="alchemistFeedback" class="description"></p>

                <div class="game-counter" id="alchemistCounter">
                    Расшифровано: 0 / 8
                </div>
            </div>

            <div class="alchemist-progress" id="alchemistProgress"></div>
        </section>
    `);

   window.alchemistElements = elements;

    // Проверка ответа по нажатию Enter
    const elementInput = document.getElementById("elementAnswer");

    if (elementInput) {
        elementInput.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                event.preventDefault();
                checkAlchemistAnswer();
            }
          });
    }
}
function checkAlchemistAnswer() {
    const elements = window.alchemistElements;
    const input = document.getElementById("elementAnswer");
    const feedback = document.getElementById("alchemistFeedback");

    if (!input || !feedback) return;

    const answer = input.value.trim().toLowerCase();
    const correct = elements[alchemistProgress].symbol.toLowerCase();

    if (answer === correct) {
        alchemistProgress++;

        feedback.textContent = "Верно! Элемент найден.";
        feedback.style.color = "#b9a9d4";

        const progress = document.getElementById("alchemistProgress");
        progress.textContent = elements
            .slice(0, alchemistProgress)
            .map(element => element.symbol)
            .join(" · ");

        document.getElementById("alchemistCounter").textContent =
            `Расшифровано: ${alchemistProgress} / 8`;

        if (alchemistProgress === elements.length) {
            setTimeout(() => {
                render(`
                    <section class="screen mini-game-screen">
                        <div class="eyebrow">THE SECRET HAS BEEN REVEALED</div>
                        <div class="magic-symbol">✧</div>
                        <h2 class="section-title">Ты разгадала послание</h2>
                        <div class="alchemist-final">I LOVE YOU</div>
                        <p class="description">
                            «Некоторые формулы невозможно объяснить наукой.
                            Но эту, кажется, ты только что расшифровала».
                        </p>
                        <button class="primary-button" onclick="startMusicChapter()">
                            Продолжить
                        </button>
                    </section>
                `);
            }, 1200);

            return;
        }

        document.getElementById("alchemistNumber").textContent =
            elements[alchemistProgress].number;

        input.value = "";
    } else {
        feedback.textContent = "Не тот элемент. Попробуй ещё раз.";
        feedback.style.color = "#e36b75";
    }
}

// ==========================================
// МУЗЫКАЛЬНАЯ ГЛАВА — ПЯТЬ ИСТОРИЙ
// ==========================================

const musicSongs = [
    {
        title: "Трупный синод",
        artist: "PYROKINESIS",
        questions: [
            {
                text: "Кого герой призывает, когда вместо небес обращается к пустоте?",
                options: ["Азазеля", "Набассу", "Бафомета", "Вельзевула"],
                correct: 1
            },
            {
                text: "Чей череп держит герой, сравнивая себя с Гамлетом?",
                options: ["Цезаря", "Йорика", "Пилата", "Вараввы"],
                correct: 1
            }
        ]
    },
    {
        title: "Сигаретка без кнопки",
        artist: "PYROKINESIS",
        questions: [
            {
                text: "Какой образ появляется в строках о пряничном доме и полной луне?",
                options: [
                    "Луна, словно нянечка, наблюдающая из окна",
                    "Луна отражается в пустом бокале",
                    "Луна освещает дорогу домой",
                    "Луна скрывается за занавесками"
                ],
                correct: 0
            },
            {
                text: "Как герой описывает собственное поведение, используя французское выражение?",
                options: ["C'est la vie", "Cherchez la femme", "Déjà vu", "L'amour toujours"],
                correct: 1
            }
        ]
    },
    {
        title: "Сшитые имена",
        artist: "PYROKINESIS",
        questions: [
            {
                text: "С кем сравнивается разноцветие точек в небе?",
                options: ["Фредди Меркьюри", "Дэвидом Боуи", "Элвисом Пресли", "Куртом Кобейном"],
                correct: 1
            },
            {
                text: "Какой предмет автор упоминает в сравнении с крошащейся материей?",
                options: ["Брауни", "Круассан", "Шоколадная конфета", "Печенье с предсказанием"],
                correct: 0
            }
        ]
    },
    {
        title: "Виа Долороса",
        artist: "PYROKINESIS",
        questions: [
            {
                text: "Что герой собирается вбить в собственную грудь, говоря о своём бутафорном доме?",
                options: ["Серебряный гвоздь", "Кол из осины", "Осколок креста", "Железный штырь"],
                correct: 1
            },
            {
                text: "Какую последовательность цифр герой выделяет в песне, связывая её с броском костей?",
                options: ["3–6–2", "6–1–6", "1–4–5", "2–5–6"],
                correct: 1
            }
        ]
    },
    {
        title: "Дети немой страны",
        artist: "КОНЕЦ СОЛНЕЧНЫХ ДНЕЙ",
        questions: [
            {
                text: "Что герой говорит о себе и других людях, называя их детьми одной страны?",
                options: ["Забытой страны", "Слепой страны", "Потерянной страны", "Чужой страны"],
                correct: 1
            },
            {
                text: "Какие дома упоминаются в песне как часть образа страны?",
                options: ["Деревянные дома", "Панельные дома", "Заброшенные дома", "Кирпичные многоэтажки"],
                correct: 1
            }
        ]
    }
];

let musicSongIndex = 0;
let musicQuestionIndex = 0;
let musicCompletedQuestions = new Set();
let musicCompletedSongs = new Set();
let musicAnswerLocked = false;
let musicTransitionTimer = null;

function resetMusicChapter() {
    if (musicTransitionTimer) clearTimeout(musicTransitionTimer);
    musicSongIndex = 0;
    musicQuestionIndex = 0;
    musicCompletedQuestions = new Set();
    musicCompletedSongs = new Set();
    musicAnswerLocked = false;
}

function startMusicChapter() {
    resetMusicChapter();
    render(`
        <section class="screen music-intro-screen">
            <div class="music-atmosphere"></div>
            <div class="eyebrow">A QUIET CHALLENGE</div>
            <div class="music-intro-copy">
                <p>Я уверен, ты справишься.</p>
                <p>Пять историй. Пять испытаний.<br>И кое-что ещё, о чём ты пока не знаешь.</p>
                <p>Не спеши. Наслаждайся каждой историей.</p>
            </div>
            <button class="primary-button music-start-button" onclick="showMusicSongIntro()">Начать</button>
        </section>
    `);
}

function musicGemMarkup(count = musicCompletedSongs.size) {
    return `<div class="music-gems" aria-hidden="true">${Array.from({length: count}, () => '<span class="music-gem"></span>').join('')}</div>`;
}

function showMusicSongIntro() {
    const song = musicSongs[musicSongIndex];
    render(`
        <section class="screen music-screen song-mood-${musicSongIndex}">
            <div class="music-atmosphere"></div>
            ${musicGemMarkup()}
            <div class="music-song-reveal">
                <div class="eyebrow">THE ${String(musicSongIndex + 1).padStart(2, '0')} STORY</div>
                <h2 class="music-song-title">${song.title}</h2>
                <div class="music-artist">${song.artist}</div>
            </div>
        </section>
    `);
    musicTransitionTimer = setTimeout(() => {
        musicQuestionIndex = musicSongIndex * 2;
        showMusicQuestion();
    }, 2100);
}

function showMusicQuestion() {
    musicAnswerLocked = false;
    const song = musicSongs[musicSongIndex];
    const localQuestionIndex = musicQuestionIndex % 2;
    const question = song.questions[localQuestionIndex];
    const isCompleted = musicCompletedQuestions.has(musicQuestionIndex);
    render(`
        <section class="screen music-screen song-mood-${musicSongIndex}">
            <div class="music-atmosphere"></div>
            ${musicGemMarkup()}
            <div class="music-question-wrap">
                <div class="eyebrow">${song.title}</div>
                <h2 class="music-question-title">${question.text}</h2>
                <div class="music-answer-list ${isCompleted ? 'music-already-completed' : ''}">
                    ${question.options.map((option, index) => `
                        <button class="music-answer-button" ${isCompleted ? 'disabled' : ''} onclick="answerMusicQuestion(${index})">
                            <span class="music-answer-marker">${String.fromCharCode(65 + index)}</span>
                            <span>${option}</span>
                        </button>
                    `).join('')}
                </div>
                <div class="music-navigation">
                    ${musicQuestionIndex > 0 ? '<button class="secondary-button" onclick="goToPreviousMusicQuestion()">← Назад</button>' : ''}
                    ${isCompleted ? '<button class="primary-button" onclick="goToNextMusicQuestion()">Продолжить →</button>' : ''}
                </div>
            </div>
        </section>
    `);
}

function answerMusicQuestion(answerIndex) {
    if (musicAnswerLocked) return;
    const question = musicSongs[musicSongIndex].questions[musicQuestionIndex % 2];
    const buttons = Array.from(document.querySelectorAll('.music-answer-button'));
    const chosen = buttons[answerIndex];
    if (!chosen) return;

    if (answerIndex !== question.correct) {
        musicAnswerLocked = true;
        chosen.classList.add('music-wrong');
        const flash = document.createElement('div');
        flash.className = 'music-lightning-flash';
        document.querySelector('.music-screen')?.appendChild(flash);
        setTimeout(() => {
            flash.remove();
            chosen.classList.remove('music-wrong');
            musicAnswerLocked = false;
        }, 650);
        return;
    }

    musicAnswerLocked = true;
    musicCompletedQuestions.add(musicQuestionIndex);
    chosen.classList.add('music-correct');
    buttons.forEach((button, index) => {
        if (index !== answerIndex) button.classList.add('music-fade');
    });

    const songQuestionNumber = musicQuestionIndex % 2;
    musicTransitionTimer = setTimeout(() => {
        if (songQuestionNumber === 0) {
            musicQuestionIndex++;
            showMusicQuestion();
        } else {
            musicCompletedSongs.add(musicSongIndex);
            showMusicGemReward();
        }
    }, 1050);
}

function goToPreviousMusicQuestion() {
    if (musicQuestionIndex <= 0) return;
    musicQuestionIndex--;
    musicSongIndex = Math.floor(musicQuestionIndex / 2);
    showMusicQuestion();
}

function goToNextMusicQuestion() {
    if (musicQuestionIndex >= musicSongs.length * 2 - 1) return;
    musicQuestionIndex++;
    musicSongIndex = Math.floor(musicQuestionIndex / 2);
    if (musicQuestionIndex % 2 === 0 && !musicCompletedSongs.has(musicSongIndex)) {
        showMusicSongIntro();
    } else {
        showMusicQuestion();
    }
}

function showMusicGemReward() {
    render(`
        <section class="screen music-screen music-gem-screen song-mood-${musicSongIndex}">
            <div class="music-atmosphere"></div>
            ${musicGemMarkup(Math.max(0, musicCompletedSongs.size - 1))}
            <div class="music-gem-arrival"><span class="music-gem music-gem-large"></span></div>
        </section>
    `);
    musicTransitionTimer = setTimeout(() => {
        if (musicSongIndex < musicSongs.length - 1) {
            musicSongIndex++;
            showMusicSongIntro();
        } else {
            showMusicCrownReveal();
        }
    }, 1750);
}

function showMusicCrownReveal() {
    render(`
        <section class="screen music-screen music-crown-screen">
            <div class="music-atmosphere"></div>
            <div class="music-crown-gems">${musicGemMarkup(5)}</div>
            <div class="music-crown-stage">
                <div class="music-crown">♛</div>
                <div class="music-crown-name">Корона Евы Королевы</div>
                <div class="music-crown-message">Ты моя Королева, слушаю и повинуюсь, раф раф</div>
                <button class="primary-button music-continue-button" onclick="showHeartGame()">Продолжить →</button>
            </div>
        </section>
    `);
}


startGame();
