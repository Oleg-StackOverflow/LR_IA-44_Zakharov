// =====================================================================
// ЛР №6. Варіант 6
// Створити html-розмітку, яка складається з наступних елементів: текст,
// маркований список.
// Натиснувши кнопку "Подвоїти", збільшити значення у кожному елементі
// списку у 2 рази. Повторний натиск на кнопці "Подвоїти" також збільшить
// значення у кожному елементі списку у 2 рази.
// =====================================================================

const listItems = document.querySelectorAll('#numbers li');
const doubleButton = document.querySelector('#double-button');

doubleButton.addEventListener('click', () => {
    // querySelectorAll повертає NodeList, у якого є метод forEach
    listItems.forEach(item => {
        item.textContent = Number(item.textContent) * 2;
    });
});
