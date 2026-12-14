// =====================================================================
// ЛР №6. Варіант 9
// Напиши скрипт, який змінює колір фону елемента <body> через інлайн-стиль
// по кліку на button.change-color і задає це значення кольору текстовим
// вмістом для span.color.
// Для генерування випадкового кольору використовуй функцію
// getRandomHexColor().
// Функція getRandomHexColor() повертає колір у hex-форматі, в той час як
// колір фону на <body> буде у форматі rgb. Це нормально й не потребує
// якихось правок.
// =====================================================================

function getRandomHexColor() {
    return `#${Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, 0)}`;
}

const changeColorButton = document.querySelector('.change-color');
const colorText = document.querySelector('.color');

changeColorButton.addEventListener('click', () => {
    const color = getRandomHexColor();
    document.body.style.backgroundColor = color;   // інлайн-стиль: <body style="background-color: ...">
    colorText.textContent = color;
});
