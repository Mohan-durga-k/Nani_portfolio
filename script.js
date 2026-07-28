/* ==========================================================================
   AI PORTFOLIO JAVASCRIPT
   Author: Kadali Harsha Kumar
   Features: Typing effect, particles, IntersectionObserver, scroll progress,
             scroll-to-top, and secure contact form validation.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Navigation Toggle ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
            mobileToggle.setAttribute('aria-expanded', !isExpanded);
            mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile nav when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.setAttribute('aria-expanded', 'false');
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // --- Sticky Header & Scroll Progress ---
    const navbar = document.getElementById('navbar');
    const scrollProgressBar = document.getElementById('scroll-progress-bar');
    const scrollToTopBtn = document.getElementById('scroll-to-top');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        
        // Sticky class toggle
        if (navbar) {
            if (scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        // Scroll Progress Bar Update
        if (scrollProgressBar && docHeight > 0) {
            const scrolledPercent = (scrollY / docHeight) * 100;
            scrollProgressBar.style.width = `${scrolledPercent}%`;
        }

        // Scroll to Top Button Visibility
        if (scrollToTopBtn) {
            if (scrollY > 300) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        }
    });

    // Scroll to Top action
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- Typing Animation ---
    const typingText = document.getElementById('typing-text');
    const phrases = [
        "Diploma 1st Year Student",
        "Artificial Intelligence & Machine Learning",
        "Python & Web Developer",
        "Tech Enthusiast"
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        if (!typingText) return;
        
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typingText.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting is faster
        } else {
            typingText.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // Natural typing speed
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            // End of phrase, wait before deleting
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Deleted, move to next phrase
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500; // Small delay before typing next
        }

        setTimeout(type, typingSpeed);
    }

    // Initialize Typing Effect
    if (typingText) {
        setTimeout(type, 1000);
    }

    // --- Active Link Highlighter (ScrollSpy via IntersectionObserver) ---
    const sections = document.querySelectorAll('section');
    
    if ('IntersectionObserver' in window && sections.length > 0) {
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -60% 0px', // Triggers when section occupies middle-ish of viewport
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        } else {
                            link.classList.remove('active');
                        }
                    });
                }
            });
        }, observerOptions);

        sections.forEach(section => observer.observe(section));
    }

    // --- Scroll Reveal Animation (Fade/Slide-up on Scroll) ---
    const reveals = document.querySelectorAll('.scroll-reveal');

    if ('IntersectionObserver' in window && reveals.length > 0) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Unobserve to keep active state permanently visible once scrolled
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        reveals.forEach(reveal => revealObserver.observe(reveal));
    } else {
        // Fallback for older browsers
        reveals.forEach(reveal => reveal.classList.add('active'));
    }

    // --- Dynamic Canvas Particles Background ---
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particlesArray = [];
        const numberOfParticles = 60;

        // Resize Canvas to fill viewport
        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        // Particle Class
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 1; // 1 to 3px size
                this.speedX = Math.random() * 0.4 - 0.2; // Slow horizontal drift
                this.speedY = Math.random() * 0.4 - 0.2; // Slow vertical drift
                this.opacity = Math.random() * 0.5 + 0.15; // Soft brightness
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Loop particles around canvas boundaries
                if (this.x > canvas.width) this.x = 0;
                if (this.x < 0) this.x = canvas.width;
                if (this.y > canvas.height) this.y = 0;
                if (this.y < 0) this.y = canvas.height;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(6, 182, 212, ${this.opacity})`; // Cyan tint
                ctx.shadowBlur = 5;
                ctx.shadowColor = '#06b6d4';
                ctx.fill();
                ctx.shadowBlur = 0; // Reset shadow for canvas performance
            }
        }

        // Initialize particles
        function initParticles() {
            particlesArray = [];
            for (let i = 0; i < numberOfParticles; i++) {
                particlesArray.push(new Particle());
            }
        }

        // Draw connections between close particles
        function connectParticles() {
            const maxDistance = 120;
            for (let a = 0; a < particlesArray.length; a++) {
                for (let b = a + 1; b < particlesArray.length; b++) {
                    const distXSq = (particlesArray[a].x - particlesArray[b].x) ** 2;
                    const distYSq = (particlesArray[a].y - particlesArray[b].y) ** 2;
                    const distance = Math.sqrt(distXSq + distYSq);

                    if (distance < maxDistance) {
                        const alpha = (1 - (distance / maxDistance)) * 0.12;
                        ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`; // Blue connecting lines
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        // Loop animation
        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();
            }
            connectParticles();
            requestAnimationFrame(animateParticles);
        }

        initParticles();
        animateParticles();
    }

    // --- Interactive Contact Form Validation ---
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Input Elements
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');
            
            let isValid = true;

            // Simple validations helper
            function validateField(input, errorId, validationCheck) {
                const formGroup = input.closest('.form-group');
                const isFieldValid = validationCheck(input.value.trim());
                
                if (!isFieldValid) {
                    formGroup.classList.add('invalid');
                    isValid = false;
                } else {
                    formGroup.classList.remove('invalid');
                }
                return isFieldValid;
            }

            // 1. Name Validation (must not be empty)
            validateField(nameInput, 'name-error', (val) => val.length > 0);

            // 2. Email Validation (standard regex pattern check)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            validateField(emailInput, 'email-error', (val) => emailRegex.test(val));

            // 3. Message Validation (must not be empty)
            validateField(messageInput, 'message-error', (val) => val.length > 0);

            // Real-time error removal on input focus / typing
            [nameInput, emailInput, messageInput].forEach(input => {
                input.addEventListener('input', () => {
                    const formGroup = input.closest('.form-group');
                    formGroup.classList.remove('invalid');
                });
            });

            if (isValid) {
                // Submit Form - Simulation (Local server only)
                const submitBtn = contactForm.querySelector('.btn-submit');
                const btnText = submitBtn.querySelector('.btn-text');
                const originalText = btnText.textContent;
                
                // Set Loading state
                submitBtn.disabled = true;
                btnText.textContent = "Sending message...";
                submitBtn.querySelector('i').className = "fa-solid fa-circle-notch fa-spin";
                
                setTimeout(() => {
                    // Success Simulation
                    submitBtn.disabled = false;
                    btnText.textContent = originalText;
                    submitBtn.querySelector('i').className = "fa-solid fa-paper-plane";
                    
                    formStatus.className = "form-status success";
                    formStatus.textContent = "Thank you! Your message has been sent successfully.";
                    
                    // Reset Form
                    contactForm.reset();
                    
                    // Clear Status after 5s
                    setTimeout(() => {
                        formStatus.style.display = 'none';
                    }, 5000);
                }, 1500);
            } else {
                // Errors present
                formStatus.className = "form-status error";
                formStatus.textContent = "Please fill in all required fields correctly.";
                formStatus.style.display = "block";
            }
        });
    }

    // --- Resume Download Placeholder Action ---
    const resumeBtn = document.getElementById('download-resume-btn');
    if (resumeBtn) {
        resumeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert("Resume download feature will be integrated once a PDF resume is uploaded.");
        });
    }
});
