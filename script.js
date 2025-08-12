function toggleMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');
    if (navMenu && hamburger) {
        navMenu.classList.toggle('visible');
        hamburger.classList.toggle('active');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', toggleMenu);
    }

    const navLinks = document.querySelectorAll('.navbar a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId.length > 1) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});


function filterProjects(category) {
    const cards = document.querySelectorAll('.project-card');
    cards.forEach(card => {
        const cardCategory = card.getAttribute('data-category') || 'all';
        if (category === 'all' || cardCategory === category) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    const nameInput = form.querySelector('#name');
    const emailInput = form.querySelector('#email');
    const messageInput = form.querySelector('#message');

    function showError(input, message) {
        let error = input.parentElement.querySelector('.error-message');
        if (!error) {
            error = document.createElement('span');
            error.className = 'error-message';
            error.style.color = 'red';
            error.style.fontSize = '0.9em';
            input.parentElement.appendChild(error);
        }
        error.textContent = message;
        input.setAttribute('aria-invalid', 'true');
    }

    function clearError(input) {
        const error = input.parentElement.querySelector('.error-message');
        if (error) error.textContent = '';
        input.removeAttribute('aria-invalid');
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    nameInput.addEventListener('input', () => {
        if (nameInput.value.trim() === '') {
            showError(nameInput, 'Name is required.');
        } else {
            clearError(nameInput);
        }
    });

    emailInput.addEventListener('input', () => {
        if (emailInput.value.trim() === '') {
            showError(emailInput, 'Email is required.');
        } else if (!isValidEmail(emailInput.value.trim())) {
            showError(emailInput, 'Enter a valid email address.');
        } else {
            clearError(emailInput);
        }
    });

    messageInput.addEventListener('input', () => {
        if (messageInput.value.trim() === '') {
            showError(messageInput, 'Message is required.');
        } else {
            clearError(messageInput);
        }
    });

    form.addEventListener('submit', (e) => {
        let valid = true;

        if (nameInput.value.trim() === '') {
            showError(nameInput, 'Name is required.');
            valid = false;
        } else {
            clearError(nameInput);
        }

        if (emailInput.value.trim() === '') {
            showError(emailInput, 'Email is required.');
            valid = false;
        } else if (!isValidEmail(emailInput.value.trim())) {
            showError(emailInput, 'Enter a valid email address.');
            valid = false;
        } else {
            clearError(emailInput);
        }

        if (messageInput.value.trim() === '') {
            showError(messageInput, 'Message is required.');
            valid = false;
        } else {
            clearError(messageInput);
        }

        if (!valid) {
            e.preventDefault();
        }
    });
});