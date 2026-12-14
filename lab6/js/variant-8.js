// =====================================================================
// ЛР №6. Варіант 8
// Напиши скрипт управління формою логіна.
// 1. Обробка відправлення форми form.login-form повинна відбуватися за
//    подією submit.
// 2. Під час відправлення форми сторінка не повинна перезавантажуватися.
// 3. Якщо при сабміті у формі є незаповнені поля, виводь alert
//    з попередженням 'All form fields must be filled in'. Не додавай на
//    інпути атрибут required, валідація має відбуватися саме через JS.
// 4. Якщо користувач заповнив усі поля і відправив форму, збери значення
//    полів в об'єкт з двома властивостями, де ключ — це ім'я інпутів,
//    а значення — відповідні значення цих інпутів, очищені від пробілів
//    по краях. Для доступу до елементів форми використовуй властивість
//    elements.
// 5. При сабміті форми виведи об'єкт із введеними даними в консоль
//    і очисти значення полів форми методом reset.
// =====================================================================

const loginForm = document.querySelector('.login-form');

loginForm.addEventListener('submit', event => {
    // скасовуємо стандартну поведінку: форма не перезавантажує сторінку
    event.preventDefault();

    // elements — колекція полів форми, доступ за атрибутом name
    const { email, password } = event.currentTarget.elements;
    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();

    if (emailValue === '' || passwordValue === '') {
        alert('All form fields must be filled in');
        return;
    }

    // ключ — ім'я інпута (атрибут name), значення — введений текст без пробілів
    const formData = {
        [email.name]: emailValue,
        [password.name]: passwordValue,
    };

    console.log(formData);
    event.currentTarget.reset();
});
