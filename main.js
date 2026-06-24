/* ==========================================
   MEMÓRIA DA COMUNICAÇÃO BRASILEIRA
   main.js
========================================== */

document.addEventListener('DOMContentLoaded', () => {

    initSlider();
    initMobileMenu();
    initScrollEffects();
    initHeaderEffect();

});

/* ==========================================
   SLIDER PRINCIPAL
========================================== */

function initSlider(){

    const slides = document.querySelectorAll('.slide');

    const nextBtn = document.getElementById('nextSlide');
    const prevBtn = document.getElementById('prevSlide');

    if(!slides.length) return;

    let current = 0;

    function showSlide(index){

        slides.forEach(slide => {
            slide.classList.remove('active');
        });

        slides[index].classList.add('active');
    }

    function nextSlide(){

        current++;

        if(current >= slides.length){
            current = 0;
        }

        showSlide(current);
    }

    function prevSlide(){

        current--;

        if(current < 0){
            current = slides.length - 1;
        }

        showSlide(current);
    }

    if(nextBtn){
        nextBtn.addEventListener('click', nextSlide);
    }

    if(prevBtn){
        prevBtn.addEventListener('click', prevSlide);
    }

    setInterval(nextSlide, 6000);
}

/* ==========================================
   MENU MOBILE
========================================== */

function initMobileMenu(){

    const btn = document.querySelector('.mobile-menu-btn');
    const menu = document.querySelector('.main-menu');

    if(!btn || !menu) return;

    btn.addEventListener('click', () => {

        menu.classList.toggle('mobile-open');
        btn.classList.toggle('active');

    });
}

/* ==========================================
   EFEITO HEADER AO ROLAR
========================================== */

function initHeaderEffect(){

    const header = document.querySelector('.header');

    if(!header) return;

    window.addEventListener('scroll', () => {

        if(window.scrollY > 60){
            header.classList.add('header-scrolled');
        }else{
            header.classList.remove('header-scrolled');
        }

    });
}

/* ==========================================
   ANIMAÇÕES AO ROLAR
========================================== */

function initScrollEffects(){

    const items = document.querySelectorAll(
        '.area-card, .collection-card, .highlight-card'
    );

    if(!items.length) return;

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if(entry.isIntersecting){

                entry.target.classList.add('visible');

                observer.unobserve(entry.target);

            }

        });

    },{
        threshold:0.15
    });

    items.forEach(item => {
        item.classList.add('fade-in');
        observer.observe(item);
    });

}

/* ==========================================
   SCROLL SUAVE MENU
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', function(e){

        const target = document.querySelector(
            this.getAttribute('href')
        );

        if(target){

            e.preventDefault();

            target.scrollIntoView({
                behavior:'smooth',
                block:'start'
            });

        }

    });

});

/* ==========================================
   BOTÃO VOLTAR AO TOPO
========================================== */

const backToTop = document.createElement('button');

backToTop.id = 'backToTop';
backToTop.innerHTML = '↑';

document.body.appendChild(backToTop);

window.addEventListener('scroll', () => {

    if(window.scrollY > 600){

        backToTop.classList.add('show');

    }else{

        backToTop.classList.remove('show');

    }

});

backToTop.addEventListener('click', () => {

    window.scrollTo({
        top:0,
        behavior:'smooth'
    });

});

/* ==========================================
   PRELOAD DE IMAGENS DO SLIDER
========================================== */

window.addEventListener('load', () => {

    const sliderImages = document.querySelectorAll('.slide img');

    sliderImages.forEach(img => {

        const image = new Image();
        image.src = img.src;

    });

});

/* ==========================================
   CONTADOR DE CARDS (opcional)
========================================== */

const totalCards = document.querySelectorAll(
    '.collection-card'
).length;

console.log(
    'Coleções carregadas:',
    totalCards
);

/* ==========================================
   EFEITO HOVER SUAVE
========================================== */

document.querySelectorAll(
    '.collection-card, .highlight-card'
).forEach(card => {

    card.addEventListener('mouseenter', () => {

        card.style.transition = 'all .25s ease';

    });

});

/* ==========================================
   CLASSES AUXILIARES PARA CSS
========================================== */

/*
Adicionar ao style.css:

.fade-in{
    opacity:0;
    transform:translateY(40px);
    transition:.8s ease;
}

.visible{
    opacity:1;
    transform:translateY(0);
}

.mobile-open{
    display:block !important;
}

.header-scrolled{
    box-shadow:0 4px 20px rgba(0,0,0,.08);
}

#backToTop{

    position:fixed;

    right:25px;
    bottom:25px;

    width:50px;
    height:50px;

    border:none;

    background:#111;
    color:#fff;

    cursor:pointer;

    opacity:0;
    visibility:hidden;

    transition:.3s;

    z-index:9999;
}

#backToTop.show{
    opacity:1;
    visibility:visible;
}
*/