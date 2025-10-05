// Theme persistence
const themeToggleButton = document.getElementById('btn');
const themeToggleText = document.getElementById('btnText');
const themeToggleIcon = document.getElementById('btnIcon');
const logoImg = document.getElementById('logo');

const THEME_KEY = 'avi-theme';

function applyTheme(theme){
    const isDark = theme === 'dark';
    document.body.classList.toggle('dark-theme', isDark);
    themeToggleText.innerHTML = isDark ? 'Light' : 'Dark';
    themeToggleIcon.src = isDark ? 'images/sun.png' : 'images/moon.png';
    logoImg.src = isDark ? 'images/logo-white.png' : 'images/logo.png';
}

const savedTheme = localStorage.getItem(THEME_KEY);
if(savedTheme){
    applyTheme(savedTheme);
} else {
    // Follow system preference on first load
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light');
}

themeToggleButton.onclick = function(){
    const newTheme = document.body.classList.contains('dark-theme') ? 'light' : 'dark';
    applyTheme(newTheme);
    try{ localStorage.setItem(THEME_KEY, newTheme); }catch(e){}
}

// Smooth scroll + active link highlight (only when using same-page anchors)
const navLinks = Array.from(document.querySelectorAll('nav ul li a'));
const sections = navLinks
    .map(a => a.getAttribute('href'))
    .filter(href => href && href.startsWith('#'))
    .map(href => document.querySelector(href))
    .filter(Boolean);

function updateActiveLink(){
    const y = window.scrollY + 120; // offset for sticky nav
    let current = '#home';
    for(const section of sections){
        if(section.offsetTop <= y){ current = `#${section.id}`; }
    }
    navLinks.forEach(a => {
        const href = a.getAttribute('href');
        a.classList.toggle('active', href === current);
    });
}

if(sections.length){
    window.addEventListener('scroll', updateActiveLink);
    window.addEventListener('load', updateActiveLink);
}

// Reveal on scroll
const observer = new IntersectionObserver((entries) => {
    for(const entry of entries){
        if(entry.isIntersecting){
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    }
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Dynamic year
const yearEl = document.getElementById('year');
if(yearEl){ yearEl.textContent = new Date().getFullYear(); }

// GSAP typing animation continuous loop
const typeTarget = document.getElementById('typewriter');
if(typeTarget && window.gsap){
    function playTyping(){
        typeTarget.style.width = '0px';
        const fullWidth = typeTarget.scrollWidth + 'px';
        const chars = (typeTarget.textContent || '').length || 1;
        const tl = gsap.timeline();
        tl.fromTo(typeTarget, { width: 0 }, { width: fullWidth, duration: 2.6, ease: `steps(${chars})` })
          .to(typeTarget, { width: 0, duration: 1.2, ease: `steps(${chars})`, delay: 0.5 })
          .add(() => playTyping());
    }
    setTimeout(playTyping, 200);
}
