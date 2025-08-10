// Portfolio Website JavaScript
class FuturisticPortfolio {
    constructor() {
        this.currentSection = 'about';
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupMouseReactive3D();
        this.setupScrollAnimations();
        this.setupTypingEffect();
        this.setupParallaxEffects();
        this.addGlitchEffect();
        this.addParticleEffects();
    }

    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('.content-section');

        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetSection = link.getAttribute('data-section');
                this.switchSection(targetSection);
            });
        });

        // Handle URL hash changes
        window.addEventListener('hashchange', () => {
            const hash = window.location.hash.slice(1);
            if (hash && this.isValidSection(hash)) {
                this.switchSection(hash);
            }
        });

        // Set initial section based on URL hash
        const initialHash = window.location.hash.slice(1);
        if (initialHash && this.isValidSection(initialHash)) {
            this.switchSection(initialHash);
        }
    }

    isValidSection(sectionName) {
        return ['about', 'projects', 'dsa-cp', 'academics'].includes(sectionName);
    }

    switchSection(sectionName) {
        if (sectionName === this.currentSection) return;

        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === sectionName) {
                link.classList.add('active');
            }
        });

        // Hide current section
        const currentSection = document.querySelector(`#${this.currentSection}`);
        if (currentSection) {
            currentSection.classList.remove('active');
        }

        // Show new section
        const newSection = document.querySelector(`#${sectionName}`);
        if (newSection) {
            newSection.classList.add('active');
            this.animateSectionEntrance(newSection);
        }

        // Update URL hash
        window.location.hash = sectionName;
        this.currentSection = sectionName;

        // Update page title
        const sectionTitles = {
            'about': 'Henil Suchak | Computer Engineering Portfolio',
            'projects': 'Projects | Henil Suchak',
            'dsa-cp': 'DSA & CP | Henil Suchak',
            'academics': 'Academics | Henil Suchak'
        };
        document.title = sectionTitles[sectionName] || 'Henil Suchak | Portfolio';
    }

    animateSectionEntrance(section) {
        // Reset animation state
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';

        // Trigger entrance animation
        setTimeout(() => {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, 100);
    }

    setupMouseReactive3D() {
        const geometricShape = document.getElementById('geometric-shape');
        if (!geometricShape) return;

        let mouseX = 0;
        let mouseY = 0;
        let targetRotationX = 0;
        let targetRotationY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
            mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
            
            targetRotationX = mouseY * 15;
            targetRotationY = mouseX * 15;
        });

        // Smooth rotation animation
        const animateRotation = () => {
            const currentRotationX = parseFloat(geometricShape.style.getPropertyValue('--rotation-x') || 0);
            const currentRotationY = parseFloat(geometricShape.style.getPropertyValue('--rotation-y') || 0);

            const newRotationX = currentRotationX + (targetRotationX - currentRotationX) * 0.05;
            const newRotationY = currentRotationY + (targetRotationY - currentRotationY) * 0.05;

            geometricShape.style.setProperty('--rotation-x', newRotationX);
            geometricShape.style.setProperty('--rotation-y', newRotationY);

            geometricShape.style.transform = `translate(-50%, -50%) rotateX(${newRotationX}deg) rotateY(${newRotationY}deg)`;

            requestAnimationFrame(animateRotation);
        };

        animateRotation();
    }

    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    
                    // Animate progress bars and charts
                    this.animateProgressBars(entry.target);
                    this.animateCPIChart(entry.target);
                }
            });
        }, observerOptions);

        // Observe all sections
        document.querySelectorAll('.content-section').forEach(section => {
            observer.observe(section);
        });
    }

    animateProgressBars(section) {
        const progressBars = section.querySelectorAll('.progress-fill, .difficulty-fill');
        progressBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0%';
            
            setTimeout(() => {
                bar.style.width = width;
            }, 500);
        });
    }

    animateCPIChart(section) {
        const cpiBars = section.querySelectorAll('.cpi-bar');
        cpiBars.forEach((bar, index) => {
            const cpi = parseFloat(bar.getAttribute('data-cpi'));
            const height = (cpi / 10) * 100; // Convert CPI to percentage height
            
            setTimeout(() => {
                bar.style.setProperty('--cpi-height', `${height}%`);
            }, index * 200);
        });
    }

    setupTypingEffect() {
        const headlines = document.querySelectorAll('.main-headline, .section-title');
        
        headlines.forEach(headline => {
            const text = headline.textContent;
            headline.textContent = '';
            
            let i = 0;
            const typeWriter = () => {
                if (i < text.length) {
                    headline.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 50);
                }
            };
            
            // Start typing when section becomes active
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(typeWriter, 500);
                        observer.unobserve(entry.target);
                    }
                });
            });
            
            observer.observe(headline);
        });
    }

    setupParallaxEffects() {
        let ticking = false;
        
        const updateParallax = () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.wireframe-container, .ambient-glow');
            
            parallaxElements.forEach((element, index) => {
                const speed = 0.5 + (index * 0.1);
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
            
            ticking = false;
        };

        const requestTick = () => {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        };

        window.addEventListener('scroll', requestTick);
    }

    addGlitchEffect() {
        const logoText = document.querySelector('.logo-text');
        if (!logoText) return;

        setInterval(() => {
            if (Math.random() < 0.1) { // 10% chance every interval
                logoText.style.textShadow = `
                    ${Math.random() * 20 - 10}px ${Math.random() * 20 - 10}px ${Math.random() * 20}px ${Math.random() > 0.5 ? 'red' : 'cyan'},
                    ${Math.random() * 20 - 10}px ${Math.random() * 20 - 10}px ${Math.random() * 20}px ${Math.random() > 0.5 ? 'blue' : 'magenta'}
                `;
                
                setTimeout(() => {
                    logoText.style.textShadow = '0 0 20px var(--accent-blue)';
                }, 100);
            }
        }, 2000);
    }

    addParticleEffects() {
        const particleContainer = document.createElement('div');
        particleContainer.className = 'particle-container';
        particleContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
        `;
        document.body.appendChild(particleContainer);

        // Create initial particles
        for (let i = 0; i < 20; i++) {
            this.createParticle(particleContainer);
        }

        // Continuously create new particles
        setInterval(() => {
            if (particleContainer.children.length < 30) {
                this.createParticle(particleContainer);
            }
        }, 2000);
    }

    createParticle(container) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: var(--accent-cyan);
            border-radius: 50%;
            pointer-events: none;
            opacity: 0.6;
            animation: particleFloat 8s linear infinite;
        `;

        // Random starting position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';

        // Random animation delay
        particle.style.animationDelay = Math.random() * 8 + 's';

        container.appendChild(particle);

        // Remove particle after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 8000);
    }
}

// Initialize portfolio when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const portfolio = new FuturisticPortfolio();

    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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

    // Add keyboard navigation
    document.addEventListener('keydown', (e) => {
        const sections = ['about', 'projects', 'dsa-cp', 'academics'];
        const currentIndex = sections.indexOf(portfolio.currentSection);
        
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            const nextIndex = (currentIndex + 1) % sections.length;
            portfolio.switchSection(sections[nextIndex]);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            const prevIndex = (currentIndex - 1 + sections.length) % sections.length;
            portfolio.switchSection(sections[prevIndex]);
        }
    });

    // Add mouse trail effect
    let mouseTrail = [];
    const maxTrailLength = 20;

    document.addEventListener('mousemove', (e) => {
        const trailPoint = {
            x: e.clientX,
            y: e.clientY,
            timestamp: Date.now()
        };

        mouseTrail.push(trailPoint);

        if (mouseTrail.length > maxTrailLength) {
            mouseTrail.shift();
        }

        // Create trail effect
        this.createTrailEffect(trailPoint);
    });

    // Create trail effect
    this.createTrailEffect = (point) => {
        const trail = document.createElement('div');
        trail.style.cssText = `
            position: fixed;
            left: ${point.x}px;
            top: ${point.y}px;
            width: 4px;
            height: 4px;
            background: var(--accent-cyan);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            opacity: 0.8;
            animation: trailFade 0.5s ease-out forwards;
        `;

        document.body.appendChild(trail);

        setTimeout(() => {
            if (trail.parentNode) {
                trail.parentNode.removeChild(trail);
            }
        }, 500);
    };
});

// Add CSS animations for particles and trail
const style = document.createElement('style');
style.textContent = `
    @keyframes particleFloat {
        0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
        }
        10% {
            opacity: 0.6;
        }
        90% {
            opacity: 0.6;
        }
        100% {
            transform: translateY(-100vh) translateX(100px);
            opacity: 0;
        }
    }

    @keyframes trailFade {
        0% {
            opacity: 0.8;
            transform: scale(1);
        }
        100% {
            opacity: 0;
            transform: scale(0.5);
        }
    }

    .animate-in {
        animation: fadeInUp 0.8s ease-out forwards;
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Mobile Menu Functionality
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    const mobileNavLinks = document.querySelector('.mobile-nav-links');
    const mobileNavLinksItems = document.querySelectorAll('.mobile-nav-links .nav-link');
    
    // Toggle mobile menu
    mobileMenuBtn.addEventListener('click', function() {
        this.classList.toggle('active');
        mobileMenuOverlay.classList.toggle('active');
        mobileNavLinks.classList.toggle('active');
        document.body.style.overflow = mobileNavLinks.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close mobile menu when clicking overlay
    mobileMenuOverlay.addEventListener('click', function() {
        mobileMenuBtn.classList.remove('active');
        mobileMenuOverlay.classList.remove('active');
        mobileNavLinks.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    // Close mobile menu when clicking navigation links
    mobileNavLinksItems.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenuBtn.classList.remove('active');
            mobileMenuOverlay.classList.remove('active');
            mobileNavLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Close mobile menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileNavLinks.classList.contains('active')) {
            mobileMenuBtn.classList.remove('active');
            mobileMenuOverlay.classList.remove('active');
            mobileNavLinks.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Update active state for mobile navigation - integrate with main navigation
    function updateMobileNavActive() {
        // Get the current active section from the main navigation
        const activeNavLink = document.querySelector('.nav-links .nav-link.active');
        if (activeNavLink) {
            const currentSection = activeNavLink.getAttribute('data-section');
            mobileNavLinksItems.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-section') === currentSection) {
                    link.classList.add('active');
                }
            });
        }
    }
    
    // Update mobile nav when main navigation changes
    const observer = new MutationObserver(updateMobileNavActive);
    const navLinksContainer = document.querySelector('.nav-links');
    if (navLinksContainer) {
        observer.observe(navLinksContainer, { 
            attributes: true, 
            subtree: true, 
            attributeFilter: ['class'] 
        });
    }
    
    // Initial update
    updateMobileNavActive();
});