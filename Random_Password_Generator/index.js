const btnEl = document.querySelector('.btn');
const inputEl = document.getElementById('input');
const copyIconEl = document.querySelector('.fa-copy');
const alertContainerEl = document.querySelector('.alert-container');

btnEl.addEventListener('click', createPassword);

copyIconEl.addEventListener('click', () => {
    if (inputEl.value === '') return;

    navigator.clipboard.writeText(inputEl.value);

    alertContainerEl.classList.remove('active');

    setTimeout(() => {
        alertContainerEl.classList.add('active');
    }, 2000);
});

function createPassword() {
    const chars =
        'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';

    const passwordLength = 14;

    let password = '';

    for (let i = 0; i < passwordLength; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }

    inputEl.value = password;
}