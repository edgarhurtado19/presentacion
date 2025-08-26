// Alternar la barra lateral
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.classList.toggle('active');
    }
}

// Mostrar contenido según el valor (Inicio)
function showInicio(value) {
    document.querySelectorAll('.inicio-content').forEach(content => {
        content.classList.remove('active');
    });

    document.querySelectorAll('.sidebar a').forEach(link => {
        link.classList.remove('active');
    });

    if (value) {
        const content = document.getElementById(`inicio-${value}`);
        const link = document.getElementById(`link-${value}`);
        if (content) content.classList.add('active');
        if (link) link.classList.add('active');
    }

    // Ocultar sidebar en móviles
    if (window.innerWidth <= 480) {
        const sidebar = document.querySelector('.sidebar');
        if (sidebar) sidebar.classList.remove('active');
    }
}

// Alternar sub-contenido desplegable
function toggleSubContent(header) {
    const content = header.nextElementSibling;
    if (content) {
        content.classList.toggle('active');
    }
}

// Alternar entre modo claro/oscuro
function toggleTheme() {
    const body = document.body;
    const themeToggle = document.querySelector('.theme-toggle');

    if (body.getAttribute('data-theme') === 'dark') {
        body.removeAttribute('data-theme');
        if (themeToggle) themeToggle.textContent = '🌙 Modo Oscuro';
        localStorage.setItem('theme', 'light');
    } else {
        body.setAttribute('data-theme', 'dark');
        if (themeToggle) themeToggle.textContent = '☀️ Modo Claro';
        localStorage.setItem('theme', 'dark');
    }
}

// Cargar tema guardado y activar animaciones
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    const themeToggle = document.querySelector('.theme-toggle');

    if (savedTheme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        if (themeToggle) themeToggle.textContent = '☀️ Modo Claro';
    } else {
        if (themeToggle) themeToggle.textContent = '🌙 Modo Oscuro';
    }

    // Animación al hacer scroll en las secciones de inicio
    const sections = document.querySelectorAll('.inicio-content section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        observer.observe(section);
    });
});
