/**
 * Premier Schools Exhibition - Main Logic
 * Requirements: Dual-axis slider, continuous sling, accessibility
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. HERO DUAL-AXIS SLIDER (Diagonal Movement) ---
    const heroTrack = document.getElementById('heroSlider');
    let heroIndex = 0;
    
    // Total steps (images ke hisaab se adjust karein)
    const totalSteps = 4; 

    function animateHero() {
        heroIndex++;
        if (heroIndex >= totalSteps) heroIndex = 0;

        // Dual-axis: X (Horizontal) aur Y (Vertical) dono change ho rahe hain
        const xMove = heroIndex * -80; // Sideways shift
        const yMove = (heroIndex % 2 === 0) ? 25 : -25; // Up-Down shift

        if (heroTrack) {
            heroTrack.style.transform = `translate(${xMove}px, ${yMove}px)`;
        }
    }

    // Auto-play interval
    let heroInterval = setInterval(animateHero, 3000);

    // Requirement: Pause on hover/focus for accessibility
    const heroContainer = document.querySelector('.hero__gallery');
    heroContainer?.addEventListener('mouseenter', () => clearInterval(heroInterval));
    heroContainer?.addEventListener('mouseleave', () => {
        clearInterval(heroInterval);
        heroInterval = setInterval(animateHero, 3000);
    });


    // --- 2. EXHIBITION HIGHLIGHTS SLIDER ---
    const exhibitionTrack = document.getElementById('exhibitionTrack');
    const nextBtn = document.querySelector('.exhibition__btn--next');
    const prevBtn = document.querySelector('.exhibition__btn--prev');
    let exhibitionIndex = 0;

    function updateExhibition() {
        if (!exhibitionTrack) return;
        
        const card = exhibitionTrack.querySelector('.exhibition-card');
        if (!card) return;

        // Gap aur width ko calculation mein lena
        const cardWidth = card.offsetWidth + 20; 
        exhibitionTrack.style.transform = `translateX(-${exhibitionIndex * cardWidth}px)`;
    }

    nextBtn?.addEventListener('click', () => {
        // Sirf 3 cards desktop par dikhte hain, isliye limit 2 tak rakhi hai
        if (exhibitionIndex < 2) { 
            exhibitionIndex++;
            updateExhibition();
        }
    });

    prevBtn?.addEventListener('click', () => {
        if (exhibitionIndex > 0) {
            exhibitionIndex--;
            updateExhibition();
        }
    });


    // --- 3. ACCESSIBILITY: Keyboard & Reduced Motion ---
    
    // Keyboard support: Arrow keys se slider control
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') nextBtn?.click();
        if (e.key === 'ArrowLeft') prevBtn?.click();
    });

    // Handle Reduced Motion (WCAG 2.2 AA requirement)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    function handleMotionPreference() {
        if (prefersReducedMotion.matches) {
            clearInterval(heroInterval);
            if (heroTrack) heroTrack.style.transition = 'none';
        }
    }

    handleMotionPreference();
    prefersReducedMotion.addEventListener('change', handleMotionPreference);
});