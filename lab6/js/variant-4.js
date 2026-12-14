// =====================================================================
// ЛР №6. Варіант 4
// Створити html-розмітку, яка складається з наступних елементів: текст,
// блок (div), дві кнопки.
// Кнопка "Зменшити" робить квадрат менше на 15 пікселів. Повторний натиск
// на кнопці "Зменшити" робить квадрат ще менше на 15 пікселів.
// "Збільшити" – робить квадрат більше на 15 пікселів. Повторний натиск
// робить квадрат ще більше на 15 пікселів.
// =====================================================================

const square = document.querySelector('#square');
const decreaseButton = document.querySelector('#decrease-button');
const increaseButton = document.querySelector('#increase-button');
const sizeLabel = document.querySelector('#size-label');

const STEP = 15;        // на скільки пікселів змінюється сторона
const MIN_SIZE = 15;    // менше квадрат не стає
const MAX_SIZE = 300;   // більше квадрат не стає

let size = 150;         // поточна сторона квадрата в пікселях

// застосовує поточний розмір до квадрата і оновлює кнопки
function render() {
    square.style.width = `${size}px`;
    square.style.height = `${size}px`;
    sizeLabel.textContent = `${size} × ${size} px`;

    // кнопка вимикається, якщо наступний крок вийде за межі
    decreaseButton.disabled = size - STEP < MIN_SIZE;
    increaseButton.disabled = size + STEP > MAX_SIZE;
}

decreaseButton.addEventListener('click', () => {
    size -= STEP;
    render();
});

increaseButton.addEventListener('click', () => {
    size += STEP;
    render();
});

render();
