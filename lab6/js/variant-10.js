// =====================================================================
// ЛР №6. Варіант 10
// Напиши скрипт створення й очищення колекції елементів.
// Є input, у який користувач вводить бажану кількість елементів. Після
// натискання на кнопку Create має рендеритися (додаватися в DOM) колекція
// з відповідною кількістю елементів і очищатися значення в інпуті.
// При повторному натисканні на кнопку Create поверх старої колекції має
// рендеритись нова. Після натискання на кнопку Destroy колекція елементів
// має очищатися.
// Значення в input має бути в межах від 1 до 100 включно. Тільки якщо воно
// задовольняє умову, мають додаватися нові <div> елементи в DOM.
// Для рендеру створи функцію createBoxes(amount), яка створює стільки <div>,
// скільки вказано в amount, і додає їх дочірніми елементами для div#boxes.
// 1. Розміри першого <div> елемента мають бути 30px на 30px.
// 2. Кожен наступний елемент повинен бути ширшим і вищим від попереднього
//    на 10px.
// 3. Усі елементи повинні мати випадковий колір фону (getRandomHexColor()).
// Для очищення колекції створи функцію destroyBoxes(), яка очищає вміст
// div#boxes.
// =====================================================================

function getRandomHexColor() {
    return `#${Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, 0)}`;
}

const amountInput = document.querySelector('#controls input');
const createButton = document.querySelector('[data-create]');
const destroyButton = document.querySelector('[data-destroy]');
const boxesContainer = document.querySelector('#boxes');

function createBoxes(amount) {
    destroyBoxes();     // нова колекція замінює стару

    const boxes = [];
    for (let i = 0; i < amount; i++) {
        const size = 30 + i * 10;
        const box = document.createElement('div');
        box.style.width = `${size}px`;
        box.style.height = `${size}px`;
        box.style.backgroundColor = getRandomHexColor();
        boxes.push(box);
    }

    // одна вставка в DOM замість amount окремих — так швидше
    boxesContainer.append(...boxes);
}

function destroyBoxes() {
    boxesContainer.innerHTML = '';
}

createButton.addEventListener('click', () => {
    const amount = Number(amountInput.value);

    if (!Number.isInteger(amount) || amount < 1 || amount > 100) {
        return;
    }

    createBoxes(amount);
    amountInput.value = '';
});

destroyButton.addEventListener('click', destroyBoxes);
