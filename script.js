document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    // Initial Load Animations (Staggered Reveal)
    const tl = gsap.timeline();

    tl.from('.logo', { y: -30, opacity: 0, duration: 1, ease: "power4.out" })
        .from('.nav-links li', { y: -30, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power4.out" }, "-=0.8")
        .from('.nav-icons i, .hamburger', { scale: 0, opacity: 0, duration: 0.8, stagger: 0.1, ease: "back.out(1.7)" }, "-=0.8");

    // Hero Text Reveal (Letter by letter effect simulated with lines)
    tl.from('.hero-title', {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        skewY: 7
    }, "-=0.5")
        .from('.hero-subtitle', { y: 20, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.8")
        .from('.btn-primary', { scale: 0.8, opacity: 0, duration: 0.8, ease: "back.out(1.7)" }, "-=0.6");

    // Organic Hero Shoe Float (Multi-axis)
    const heroShoe = document.querySelector('.floating-shoe');

    // Entrance
    tl.from(heroShoe, {
        x: 100,
        y: 50,
        opacity: 0,
        rotation: 15,
        scale: 0.8,
        duration: 1.5,
        ease: "power3.out"
    }, "-=1.2");

    // Continuous Float
    gsap.to(heroShoe, {
        y: -25,
        x: 10,
        rotation: 3,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    // ---------------------------------------------
    // 3D Tilt Effect for Product Cards
    // ---------------------------------------------
    const cards = document.querySelectorAll('.product-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate rotation values based on mouse position
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10; // Max 10deg rotation
            const rotateY = ((x - centerX) / centerX) * 10;

            gsap.to(card, {
                rotationX: rotateX,
                rotationY: rotateY,
                duration: 0.4,
                ease: "power2.out",
                transformPerspective: 1000,
                transformOrigin: "center"
            });

            // Parallax the image inside
            const img = card.querySelector('img');
            gsap.to(img, {
                x: (x - centerX) * 0.1,
                y: (y - centerY) * 0.1,
                duration: 0.4,
                ease: "power2.out"
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                rotationX: 0,
                rotationY: 0,
                duration: 0.7,
                ease: "elastic.out(1, 0.5)"
            });

            const img = card.querySelector('img');
            gsap.to(img, {
                x: 0,
                y: 0,
                duration: 0.7,
                ease: "elastic.out(1, 0.5)"
            });
        });
    });

    // ---------------------------------------------
    // Magnetic Button Effect
    // ---------------------------------------------
    const btns = document.querySelectorAll('.btn-primary');
    btns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(btn, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.3,
                ease: "power2.out"
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: "elastic.out(1, 0.3)"
            });
        });
    });

    // ---------------------------------------------
    // Enhanced Scroll Reveals
    // ---------------------------------------------

    // Featured Header
    gsap.from('.section-header h2', {
        scrollTrigger: {
            trigger: '.featured',
            start: 'top 80%',
            toggleActions: "play none none reverse"
        },
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power4.out"
    });

    gsap.from('.line-break', {
        scrollTrigger: {
            trigger: '.featured',
            start: 'top 80%',
        },
        scaleX: 0,
        duration: 1,
        ease: "power3.out"
    });

    // Product Grid Stagger
    gsap.from('.product-card', {
        scrollTrigger: {
            trigger: '.product-grid',
            start: 'top 75%',
        },
        y: 80,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power4.out"
    });

    // Showcase Parallax
    gsap.to('.showcase-image img', {
        scrollTrigger: {
            trigger: '.showcase',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
        },
        y: 50, // Gentle parallax
        ease: 'none'
    });

    // Showcase Text Reveal
    gsap.from('.showcase-text > *', {
        scrollTrigger: {
            trigger: '.showcase',
            start: 'top 70%',
        },
        x: 50,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: "power3.out"
    });

    // Newsletter Entrance
    gsap.from('.newsletter-content', {
        scrollTrigger: {
            trigger: '.newsletter',
            start: 'top 75%',
        },
        scale: 0.9,
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "back.out(1.5)"
    });
});
