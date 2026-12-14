// =====================================================================
// ЛР №6. Варіант 2
// Створити html-розмітку, яка складається з наступних елементів: текст,
// кнопка, два інпута (поля введення).
// Після натискання кнопки "SWAP ME" здійснюється обмін вмістом між двома
// інпутами. Можна натиснути на неї кілька разів або вручну змінити вміст
// інпутів.
// =====================================================================

const leftInput = document.querySelector('#left-input');
const rightInput = document.querySelector('#right-input');
const swapButton = document.querySelector('#swap-button');

swapButton.addEventListener('click', () => {
    // тимчасова змінна зберігає значення першого поля,
    // поки в нього записується значення другого
    const temp = leftInput.value;
    leftInput.value = rightInput.value;
    rightInput.value = temp;
});
