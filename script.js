let currentLang = 'hu';

window.onload = () => document.body.classList.add('loaded');

function changeLang(lang) {
    currentLang = lang;
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`btn-${lang}`).classList.add('active');

    // Fordítások
    document.querySelectorAll('.project-link').forEach(link => {
        link.innerText = link.getAttribute(`data-${lang}`);
    });
    
    const btnTexts = { 'hu': 'LEÍRÁS', 'en': 'DETAILS', 'de': 'DETAILS' };
    document.querySelectorAll('.info-btn').forEach(btn => btn.innerText = btnTexts[lang]);
    
    const loaders = { 'hu': 'BETÖLTÉS...', 'en': 'LOADING...', 'de': 'LADEN...' };
    document.querySelector('.loader-text').innerText = loaders[lang];
}

// Modal kezelés
function openModal(id) {
    const projectLink = document.querySelectorAll('.project-item')[id-1].querySelector('.project-link');
    const descDiv = document.getElementById(`desc-${id}`);
    
    document.getElementById('modalTitle').innerText = projectLink.getAttribute(`data-${currentLang}`);
    document.getElementById('modalDescription').innerText = descDiv.getAttribute(`data-${currentLang}`);
    document.getElementById('projectModal').style.display = 'flex';
}

function closeModal() { document.getElementById('projectModal').style.display = 'none'; }

// Kurzorkövetés és interakció
const cursor = document.querySelector('.cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

const interact = (el, scale) => {
    el.addEventListener('mouseenter', () => cursor.style.transform = `translate(-50%, -50%) scale(${scale})`);
    el.addEventListener('mouseleave', () => cursor.style.transform = `translate(-50%, -50%) scale(1)`);
};

document.querySelectorAll('.project-link').forEach(el => interact(el, 6));
document.querySelectorAll('.lang-btn, .logo, .info-btn, .close-btn').forEach(el => interact(el, 3));

// Háttérszín váltó
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            document.body.style.backgroundColor = entry.target.getAttribute('data-color');
            document.body.style.color = entry.target.getAttribute('data-text');
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.project-item').forEach(s => observer.observe(s));