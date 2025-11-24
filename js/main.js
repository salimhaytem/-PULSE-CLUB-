// Main JavaScript for PULSE Club Website

document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
    });
    
    // Close mobile menu when clicking on a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.add('hidden');
        });
    });
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Smooth scroll for navigation links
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
    
    // Intersection Observer for section reveal animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all sections with the reveal class
    const revealSections = document.querySelectorAll('.section-reveal');
    revealSections.forEach(section => {
        observer.observe(section);
    });
    
    // Contact Form Submission
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Show success message
        const formData = new FormData(contactForm);
        
        // Create success message
        const successMessage = document.createElement('div');
        successMessage.className = 'fixed top-20 right-6 bg-gradient-to-r from-green-600 to-green-500 text-white px-6 py-4 rounded-lg shadow-lg z-50';
        successMessage.innerHTML = `
            <div class="flex items-center gap-3">
                <i class="fas fa-check-circle text-2xl"></i>
                <div>
                    <h4 class="font-bold">Demande envoyée !</h4>
                    <p class="text-sm">Nous vous recontacterons bientôt.</p>
                </div>
            </div>
        `;
        
        document.body.appendChild(successMessage);
        
        // Remove message after 5 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
        
        // Reset form
        contactForm.reset();
    });
    
    // Gallery Image Click (Modal functionality could be added here)
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            // Add modal functionality here if needed
            console.log('Gallery item clicked');
        });
    });
    
    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroSection = document.querySelector('.hero-section');
        
        if (heroSection) {
            heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
    
    // Add hover effect to event cards
    const eventCards = document.querySelectorAll('.card-hover');
    
    eventCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Booking buttons functionality
    const bookingButtons = document.querySelectorAll('button');
    
    bookingButtons.forEach(button => {
        if (button.textContent.includes('Réserver')) {
            button.addEventListener('click', function() {
                // Scroll to contact section
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                    contactSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
                
                // Show notification
                const notification = document.createElement('div');
                notification.className = 'fixed top-20 right-6 bg-gradient-to-r from-pink-600 to-purple-600 text-white px-6 py-4 rounded-lg shadow-lg z-50 neon-border';
                notification.innerHTML = `
                    <div class="flex items-center gap-3">
                        <i class="fas fa-ticket-alt text-2xl"></i>
                        <div>
                            <h4 class="font-bold">Réservation</h4>
                            <p class="text-sm">Remplissez le formulaire ci-dessous</p>
                        </div>
                    </div>
                `;
                
                document.body.appendChild(notification);
                
                setTimeout(() => {
                    notification.remove();
                }, 4000);
            });
        }
    });
    
    // Add loading animation
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
    });
    
    // Dynamic time display
    function updateTime() {
        const now = new Date();
        const hours = now.getHours();
        const heroSection = document.querySelector('.hero-section');
        
        // Change hero opacity based on time of day (just for fun effect)
        if (heroSection && hours >= 20 || hours <= 6) {
            // Night time - full brightness
            heroSection.style.filter = 'brightness(1)';
        } else {
            // Day time - slightly dimmed
            heroSection.style.filter = 'brightness(0.9)';
        }
    }
    
    updateTime();
    setInterval(updateTime, 60000); // Update every minute
    
    // Add pulse animation to important elements
    function addPulseToElements() {
        const importantElements = document.querySelectorAll('.gradient-text');
        
        setInterval(() => {
            importantElements.forEach(element => {
                element.style.animation = 'none';
                setTimeout(() => {
                    element.style.animation = 'gradient 3s ease infinite';
                }, 10);
            });
        }, 5000);
    }
    
    addPulseToElements();
    
    // Easter egg: Konami code
    let konamiCode = [];
    const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    
    document.addEventListener('keydown', function(e) {
        konamiCode.push(e.key);
        konamiCode = konamiCode.slice(-10);
        
        if (konamiCode.join('') === konamiPattern.join('')) {
            // Activate party mode!
            document.body.style.animation = 'gradient 1s ease infinite';
            
            const partyMessage = document.createElement('div');
            partyMessage.className = 'fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-pink-600 to-purple-600 text-white px-12 py-8 rounded-lg shadow-2xl z-50 neon-border text-center';
            partyMessage.innerHTML = `
                <div class="text-6xl mb-4">🎉</div>
                <h3 class="text-3xl font-bold mb-2">PARTY MODE ACTIVATED!</h3>
                <p class="text-xl">You found the secret!</p>
            `;
            
            document.body.appendChild(partyMessage);
            
            setTimeout(() => {
                partyMessage.remove();
                document.body.style.animation = 'none';
            }, 3000);
            
            konamiCode = [];
        }
    });
    
    // Add social media share functionality
    const shareButtons = document.querySelectorAll('.fab');
    
    shareButtons.forEach(button => {
        button.parentElement.addEventListener('click', function(e) {
            e.preventDefault();
            
            const platform = this.querySelector('i').classList[1].replace('fa-', '');
            
            const shareNotification = document.createElement('div');
            shareNotification.className = 'fixed bottom-6 right-6 bg-gray-800 text-white px-6 py-4 rounded-lg shadow-lg z-50';
            shareNotification.innerHTML = `
                <div class="flex items-center gap-3">
                    <i class="${this.querySelector('i').className} text-2xl text-pink-500"></i>
                    <p>Suivez-nous sur ${platform}!</p>
                </div>
            `;
            
            document.body.appendChild(shareNotification);
            
            setTimeout(() => {
                shareNotification.remove();
            }, 3000);
        });
    });
    
    // Preload images for better performance
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        const imgSrc = img.src;
        const imgElement = new Image();
        imgElement.src = imgSrc;
    });
    
    // Add music visualizer effect (decorative)
    function createMusicBars() {
        const heroSection = document.querySelector('.hero-section');
        const barsContainer = document.createElement('div');
        barsContainer.className = 'fixed bottom-0 left-0 right-0 flex justify-around items-end h-20 px-4 pointer-events-none z-10';
        barsContainer.style.opacity = '0.3';
        
        for (let i = 0; i < 50; i++) {
            const bar = document.createElement('div');
            bar.className = 'bg-gradient-to-t from-pink-500 to-purple-500 w-1';
            bar.style.height = Math.random() * 100 + '%';
            bar.style.animation = `pulse ${Math.random() * 1 + 0.5}s ease-in-out infinite`;
            bar.style.animationDelay = `${Math.random() * 0.5}s`;
            barsContainer.appendChild(bar);
        }
        
        document.body.appendChild(barsContainer);
        
        // Animate bars
        setInterval(() => {
            barsContainer.querySelectorAll('div').forEach(bar => {
                bar.style.height = Math.random() * 100 + '%';
            });
        }, 200);
    }
    
    // Uncomment to enable music visualizer
    // createMusicBars();
    
    console.log('🎵 PULSE Club Website Loaded Successfully! 🎵');
    console.log('Experience the ultimate nightlife at PULSE!');
});
