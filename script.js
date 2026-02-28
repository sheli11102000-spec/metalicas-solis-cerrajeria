document.addEventListener('DOMContentLoaded', () => {
    // 1. Resaltado de menú dinámico
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });

    // 2. Lógica de formulario de contacto
    const contactForm = document.getElementById('form-contacto');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nombre = document.getElementById('nombre').value;
            alert(`¡Excelente elección, ${nombre}! Hemos recibido tu mensaje y un asesor técnico te contactará pronto.`);
            contactForm.reset();
        });
    }
});