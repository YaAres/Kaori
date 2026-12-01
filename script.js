javascript

Copy code
const questions = [
    // Вопросы здесь
];

let currentQuestion = 0;
const app = document.getElementById('app');

function startGame() {
    app.innerHTML = `
        <div class="title">Привет, принцесса.</div>
        <button class="button" onclick="nextQuestion()">Начать приключение</button>
    `;
}

function nextQuestion() {
    if (currentQuestion < questions.length) {
        showQuestion(questions[currentQuestion]);
        currentQuestion++;
    } else {
        showSecretMessage();
    }
}

function showQuestion(question) {
    app.innerHTML = `
        <div class="title">${question.text}</div>
        ${question.options.map((option, index) => `
            <button class="button" onclick="selectAnswer(${index})">${option}</button>
        `).join('')}
    `;
}

function selectAnswer(index) {
    // Реакция после ответа
    nextQuestion();
}

function showSecretMessage() {
    app.innerHTML = `
        <div class="title">Все испытания пройдены!</div>
        <button class="button" onclick="showFinalScreen()">Продолжить</button>
    `;
}

function showFinalScreen() {
    app.innerHTML = `
        <div class="title">Ева, знаешь...</div>
        <p>Я хочу быть твоим человеком...</p>
        <button class="button" onclick="conclude('yes')">Да ❤️</button>
        <button class="button" onclick="conclude('think')">Мне нужно подумать</button>
    `;
}

function conclude(response) {
    if (response === 'yes') {
        app.innerHTML = `<div class="title">Ура! ❤️ Фейерверк! 🎉</div>`;
    } else {
        app.innerHTML = `<div class="title">Не торопись, подумай! 😊</div>`;
    }
}

startGame();