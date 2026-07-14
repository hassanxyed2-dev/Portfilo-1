// Contact form ka fake-submit (backend nahi hai abhi, isliye sirf message dikhata hai)
const form = document.getElementById('contactForm');
const status = document.getElementById('form-status');

form.addEventListener('submit', function (e) {
    e.preventDefault(); // page reload rok raha hai
    status.textContent = 'Thanks! Your message has been noted.';
    form.reset();
});

// Footer mein current year khud aa jaye
document.getElementById('year').textContent = new Date().getFullYear();