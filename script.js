document.addEventListener('DOMContentLoaded', () => {
    const promoBtn = document.getElementById('promo-btn');
    const promoMessage = document.getElementById('promo-message');

    promoBtn.addEventListener('click', () => {
        promoMessage.textContent = 'Ваш промокод на скидку: TRAVEL2026';
        promoMessage.classList.remove('hidden');
    });

    const bookButtons = document.querySelectorAll('.book-btn');
    bookButtons.forEach(button => {
        button.addEventListener('click', () => {
            const place = button.getAttribute('data-place');
            alert(`Вы выбрали направление: «${place}». Менеджер скоро свяжется с вами!`);
        });
    });
});
