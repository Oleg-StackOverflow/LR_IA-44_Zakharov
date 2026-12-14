// =====================================================================
// ЛР №6. Варіант 7
// HTML містить список категорій ul#categories.
// Напиши скрипт, який:
// 1. Порахує і виведе в консоль кількість категорій в ul#categories,
//    тобто елементів li.item.
// 2. Для кожного элемента li.item у списку ul#categories знайде і виведе
//    в консоль текст заголовку елемента (тегу <h2>) і кількість елементів
//    в категорії (усіх <li>, вкладених в нього).
// Для виконання цього завдання потрібно використати метод forEach()
// і властивості навігації по DOM.
// =====================================================================

const categories = document.querySelectorAll('#categories .item');

console.log(`Number of categories: ${categories.length}`);

categories.forEach(item => {
    // навігація по DOM: перший дочірній елемент li.item — це <h2>,
    // останній — вкладений <ul>, а його children — це всі <li> категорії
    const title = item.firstElementChild.textContent;
    const count = item.lastElementChild.children.length;

    console.log(`Category: ${title}`);
    console.log(`Elements: ${count}`);
});
