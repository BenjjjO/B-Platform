const animateOnScroll = () =>{
    const observer = new IntersectionObserver((entries)=>{
        entries.forEach(entry =>{
            if(entry.Intersecting){
                entry.target.computedStyleMap.opacity = '1';
                entry.target.computedStyleMap.transform = 'translateY(0) translate(0)';
            }
        });
    },{threshold: 0.1 });
    document.querySelectorAll('.animate-up, .animate-in').forEach(el =>{
        el.style.opacity = '0';
        observer.observe(el);
    })
};
const initSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
};

const initNavbarEffect = ()=>{
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll',()=>{
        const currentScroll = window.pageYOffset;

        if(currentScroll <=0 ){
            navbar.style.boxShadow ='none'
            return;
        }
        if(currentScroll > lastScroll){
            navbar.style.transform = 'translateY(-100%)'
        }else {
            navbar.style.transform = 'translate(0)';
            navbar.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
        }
        lastScroll = currentScroll
    })
}
const initPricingEffect = () =>{
const cards = document.querySelectorAll('.priceing-card')

cards.forEach(card=>{
    card.addEventListener('mouseover' ,()=>{
        if(!card.addEventListener.contains('featured')){
            card.style.transform = 'scale()1.03';
        }
    })
    card.addEventListener('mouseout',()=>{
        if(!card.classList.contains('featured')){
            card.style.transform = 'scale(1)';
        }
    })
})
}
const initButtonEffects = ()=>{
    const buttons = document.querySelectorAll('.cta-button, .primary-button, .secondary-button, .priceing-button')

    buttons.forEach(button => {
        button.addEventListener('mouseover', () => {
            button.style.transform = 'translateY(-2px)';
            button.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        });
        button.addEventListener('mouseout', () => {
            button.style.transform = 'translateY(0)';
            button.style.boxShadow = 'none';
        });
    });
    
}
const initFeatureEffects = () => {
    const cards = document.querySelectorAll('.feature-card');

    cards.forEach(card => {
        card.addEventListener('mouseover', () => {
            const icon = card.querySelector('.feature-icon'); 
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
            }
        });

        card.addEventListener('mouseout', () => {
            const icon = card.querySelector('.feature-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
};

window.addEventListener('DOMContentLoaded',()=>{
    animateOnScroll();
    initSmoothScroll();
    initNavbarEffect();
    initPricingEffect();
    initButtonEffects();
    initFeatureEffects();
})