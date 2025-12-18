// ==================== PORTFOLIO JAVASCRIPT ====================
        
        // Global variables
        let isThemeDark = true;
        let mouseX = 0;
        let mouseY = 0;
        let cursorX = 0;
        let cursorY = 0;
        let particles = [];
        let canvas, ctx;
        
        // ==================== INITIALIZATION ====================
        document.addEventListener('DOMContentLoaded', function() {
            initializePortfolio();
        });
        
        function initializePortfolio() {
            // Initialize all components
            initializeCursor();
            initializeParticles();
            initializeScrollAnimations();
            initializeThemeToggle();
            initializeTypewriter();
            initializeTechFilters();
            initializeProjectModals();
            initializeContactForm();
            initializeNavigation();
            initializeSkillBars();
            
            // Hide loading screen after initialization
            setTimeout(() => {
                document.getElementById('loadingScreen').classList.add('hidden');
            }, 1500);
        }
        
        // ==================== CUSTOM CURSOR ====================
        function initializeCursor() {
            const cursor = document.querySelector('.cursor');
            const cursorTrail = document.querySelector('.cursor-trail');
            
            document.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
            });
            
            function updateCursor() {
                // Smooth interpolation for cursor position
                cursorX += (mouseX - cursorX) * 0.1;
                cursorY += (mouseY - cursorY) * 0.1;
                
                cursor.style.left = cursorX + 'px';
                cursor.style.top = cursorY + 'px';
                
                cursorTrail.style.left = cursorX + 'px';
                cursorTrail.style.top = cursorY + 'px';
                
                requestAnimationFrame(updateCursor);
            }
            
            updateCursor();
            
            // Add hover effects to interactive elements
            const interactiveElements = document.querySelectorAll('a, button, .tech-item, .project-card');
            interactiveElements.forEach(element => {
                element.addEventListener('mouseenter', () => {
                    cursor.classList.add('hover');
                    cursorTrail.classList.add('hover');
                });
                
                element.addEventListener('mouseleave', () => {
                    cursor.classList.remove('hover');
                    cursorTrail.classList.remove('hover');
                });
            });
        }
        
        // ==================== PARTICLES BACKGROUND ====================
        function initializeParticles() {
            canvas = document.getElementById('particles-canvas');
            ctx = canvas.getContext('2d');
            
            function resizeCanvas() {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
            }
            
            resizeCanvas();
            window.addEventListener('resize', resizeCanvas);
            
            // Create particles
            const particleCount = Math.min(50, Math.floor(window.innerWidth / 20));
            for (let i = 0; i < particleCount; i++) {
                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 0.5) * 0.5,
                    radius: Math.random() * 2 + 1,
                    opacity: Math.random() * 0.5 + 0.2
                });
            }
            
            function animateParticles() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                
                particles.forEach(particle => {
                    // Update position
                    particle.x += particle.vx;
                    particle.y += particle.vy;
                    
                    // Bounce off edges
                    if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
                    if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
                    
                    // Draw particle
                    ctx.beginPath();
                    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(5, 217, 232, ${particle.opacity})`;
                    ctx.fill();
                });
                
                // Draw connections
                particles.forEach((particle, i) => {
                    particles.slice(i + 1).forEach(otherParticle => {
                        const dx = particle.x - otherParticle.x;
                        const dy = particle.y - otherParticle.y;
                        const distance = Math.sqrt(dx * dx + dy * dy);
                        
                        if (distance < 100) {
                            ctx.beginPath();
                            ctx.moveTo(particle.x, particle.y);
                            ctx.lineTo(otherParticle.x, otherParticle.y);
                            ctx.strokeStyle = `rgba(5, 217, 232, ${0.1 * (1 - distance / 100)})`;
                            ctx.stroke();
                        }
                    });
                });
                
                requestAnimationFrame(animateParticles);
            }
            
            animateParticles();
        }
        
        // ==================== SCROLL ANIMATIONS ====================
        function initializeScrollAnimations() {
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        
                        // Stagger animation for child elements
                        const staggerItems = entry.target.querySelectorAll('.stagger-item');
                        staggerItems.forEach((item, index) => {
                            setTimeout(() => {
                                item.classList.add('visible');
                            }, index * 100);
                        });
                    }
                });
            }, observerOptions);
            
            // Observe all fade-in elements
            document.querySelectorAll('.fade-in').forEach(element => {
                observer.observe(element);
            });
            
            // Back to top button
            const backToTop = document.getElementById('backToTop');
            window.addEventListener('scroll', () => {
                if (window.scrollY > 500) {
                    backToTop.classList.add('visible');
                } else {
                    backToTop.classList.remove('visible');
                }
                
                // Update active navigation link
                updateActiveNavigation();
            });
            
            backToTop.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
        
        // ==================== THEME TOGGLE ====================
        function initializeThemeToggle() {
            const themeToggle = document.getElementById('themeToggle');
            const html = document.documentElement;
            
            // Load saved theme
            const savedTheme = localStorage.getItem('theme');
            if (savedTheme === 'storm') {
                html.setAttribute('data-theme', 'storm');
                isThemeDark = false;
            }
            
            themeToggle.addEventListener('click', () => {
                isThemeDark = !isThemeDark;
                
                if (isThemeDark) {
                    html.removeAttribute('data-theme');
                    localStorage.removeItem('theme');
                } else {
                    html.setAttribute('data-theme', 'storm');
                    localStorage.setItem('theme', 'storm');
                }
                
                // Animate theme toggle
                anime({
                    targets: themeToggle,
                    rotate: '1turn',
                    duration: 500,
                    easing: 'easeInOutQuad'
                });
            });
        }
        
        // ==================== TYPEWRITER EFFECT ====================
        function initializeTypewriter() {
            const texts = [
                'Full-Stack Developer',
                'Building the Future of Web',
                'Passionate about Clean Code',
            ];
            
            let textIndex = 0;
            let charIndex = 0;
            let isDeleting = false;
            const typedTextElement = document.getElementById('typedText');
            
            function typeText() {
                const currentText = texts[textIndex];
                
                if (isDeleting) {
                    typedTextElement.textContent = currentText.substring(0, charIndex - 1);
                    charIndex--;
                } else {
                    typedTextElement.textContent = currentText.substring(0, charIndex + 1);
                    charIndex++;
                }
                
                let typeSpeed = isDeleting ? 50 : 100;
                
                if (!isDeleting && charIndex === currentText.length) {
                    typeSpeed = 2000;
                    isDeleting = true;
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false;
                    textIndex = (textIndex + 1) % texts.length;
                    typeSpeed = 500;
                }
                
                setTimeout(typeText, typeSpeed);
            }
            
            typeText();
        }
        
        // ==================== TECH STACK FILTERS ====================
        function initializeTechFilters() {
            const filters = document.querySelectorAll('.tech-filter');
            const techItems = document.querySelectorAll('.tech-item');
            const searchInput = document.getElementById('techSearch');
            
            // Filter buttons
            filters.forEach(filter => {
                filter.addEventListener('click', () => {
                    // Update active filter
                    filters.forEach(f => f.classList.remove('active'));
                    filter.classList.add('active');
                    
                    const category = filter.dataset.filter;
                    
                    // Filter tech items
                    techItems.forEach(item => {
                        const techCategory = item.closest('.tech-category').dataset.category;
                        const shouldShow = category === 'all' || techCategory === category;
                        
                        if (shouldShow) {
                            item.style.display = 'block';
                            anime({
                                targets: item,
                                opacity: [0, 1],
                                translateY: [20, 0],
                                duration: 300,
                                delay: Math.random() * 200
                            });
                        } else {
                            item.style.display = 'none';
                        }
                    });
                });
            });
            
            // Search functionality
            searchInput.addEventListener('input', (e) => {
                const searchTerm = e.target.value.toLowerCase();
                
                techItems.forEach(item => {
                    const techName = item.textContent.toLowerCase();
                    const shouldShow = techName.includes(searchTerm);
                    
                    item.style.display = shouldShow ? 'block' : 'none';
                    
                    if (shouldShow && searchTerm) {
                        // Highlight matching text
                        const regex = new RegExp(`(${searchTerm})`, 'gi');
                        item.innerHTML = item.textContent.replace(regex, '<mark style="background: var(--accent-secondary); color: var(--bg-primary);">$1</mark>');
                    } else {
                        item.innerHTML = item.textContent;
                    }
                });
            });
        }
        
        // ==================== PROJECT MODALS ====================
        function initializeProjectModals() {
            const projectCards = document.querySelectorAll('.project-card');
            const modal = document.getElementById('projectModal');
            const modalClose = document.getElementById('modalClose');
            
            const projectData = {
                'feedback-radar': {
                    title: 'Feedback Radar',
                    description: 'A comprehensive feedback analysis platform that helps businesses understand customer sentiment through AI-powered analytics.',
                    features: [
                        'Real-time sentiment analysis',
                        'AI-powered summarization',
                        'Interactive dashboards',
                        'Multi-channel feedback collection',
                        'Automated reporting'
                    ],
                    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Laravel', 'MySQL', 'Python', 'TensorFlow'],
                    challenges: 'Implementing real-time sentiment analysis at scale while maintaining performance and accuracy.',
                    solution: 'Used microservices architecture with event-driven processing and caching strategies.'
                },
                'ai-assistant': {
                    title: 'AI Code Assistant',
                    description: 'An intelligent code completion tool that helps developers write better code faster.',
                    features: [
                        'Context-aware code completion',
                        'Error detection and suggestions',
                        'Code refactoring assistance',
                        'Multi-language support',
                        'Integration with popular IDEs'
                    ],
                    technologies: ['Python', 'TensorFlow', 'React', 'Node.js', 'WebSockets'],
                    challenges: 'Training ML models to understand code context and provide accurate suggestions.',
                    solution: 'Implemented transformer-based models with fine-tuning on open-source codebases.'
                },
                'data-viz': {
                    title: 'Data Visualization Hub',
                    description: 'A powerful platform for creating interactive data visualizations and dashboards.',
                    features: [
                        'Drag-and-drop dashboard builder',
                        'Real-time data updates',
                        'Custom chart types',
                        'Data export capabilities',
                        'Collaborative features'
                    ],
                    technologies: ['D3.js', 'React', 'Python', 'PostgreSQL', 'Redis', 'Docker'],
                    challenges: 'Handling large datasets efficiently while providing smooth interactions.',
                    solution: 'Implemented data aggregation pipelines and progressive loading strategies.'
                }
            };
            
            projectCards.forEach(card => {
                card.addEventListener('click', () => {
                    const projectId = card.dataset.project;
                    const project = projectData[projectId];
                    
                    if (project) {
                        showProjectModal(project);
                    }
                });
            });
            
            modalClose.addEventListener('click', () => {
                modal.classList.remove('active');
            });
            
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                }
            });
            
            function showProjectModal(project) {
                const modalTitle = document.getElementById('modalTitle');
                const modalBody = document.getElementById('modalBody');
                
                modalTitle.textContent = project.title;
                modalBody.innerHTML = `
                    <div style="margin-bottom: 1.5rem;">
                        <p style="color: var(--text-secondary); line-height: 1.6;">${project.description}</p>
                    </div>
                    
                    <div style="margin-bottom: 1.5rem;">
                        <h4 style="color: var(--accent-secondary); margin-bottom: 0.5rem;">Key Features</h4>
                        <ul style="color: var(--text-secondary); line-height: 1.6;">
                            ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div style="margin-bottom: 1.5rem;">
                        <h4 style="color: var(--accent-secondary); margin-bottom: 0.5rem;">Technologies Used</h4>
                        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                            ${project.technologies.map(tech => `
                                <span style="padding: 0.25rem 0.75rem; background: var(--surface); border: 1px solid var(--border-glass); border-radius: 1rem; font-size: 0.875rem; color: var(--text-secondary);">${tech}</span>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div style="margin-bottom: 1.5rem;">
                        <h4 style="color: var(--accent-secondary); margin-bottom: 0.5rem;">Challenges & Solutions</h4>
                        <p style="color: var(--text-secondary); line-height: 1.6; margin-bottom: 0.5rem;"><strong>Challenge:</strong> ${project.challenges}</p>
                        <p style="color: var(--text-secondary); line-height: 1.6;"><strong>Solution:</strong> ${project.solution}</p>
                    </div>
                `;
                
                modal.classList.add('active');
            }
        }
        
        // ==================== CONTACT FORM ====================
        function initializeContactForm() {
            const contactForm = document.getElementById('contactForm');
            
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // Get form data
                const formData = new FormData(contactForm);
                const data = Object.fromEntries(formData);
                
                // Validate form
                if (!data.name || !data.email || !data.message) {
                    showNotification('Please fill in all fields.', 'error');
                    return;
                }
                
                if (!isValidEmail(data.email)) {
                    showNotification('Please enter a valid email address.', 'error');
                    return;
                }
                
                // Simulate form submission
                const submitButton = contactForm.querySelector('button[type="submit"]');
                const originalText = submitButton.textContent;
                
                submitButton.textContent = 'Sending...';
                submitButton.disabled = true;
                
                setTimeout(() => {
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                    contactForm.reset();
                    showNotification('Message sent successfully! Thank you for reaching out.', 'success');
                }, 2000);
            });
            
            function isValidEmail(email) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return emailRegex.test(email);
            }
            
            function showNotification(message, type) {
                const notification = document.createElement('div');
                notification.style.cssText = `
                    position: fixed;
                    top: 100px;
                    right: 20px;
                    background: ${type === 'success' ? 'var(--success)' : 'var(--error)'};
                    color: white;
                    padding: 1rem 1.5rem;
                    border-radius: 0.5rem;
                    z-index: 10000;
                    font-size: 0.875rem;
                    transform: translateX(100%);
                    transition: transform 0.3s ease;
                `;
                notification.textContent = message;
                
                document.body.appendChild(notification);
                
                // Animate in
                setTimeout(() => {
                    notification.style.transform = 'translateX(0)';
                }, 100);
                
                // Remove after 5 seconds
                setTimeout(() => {
                    notification.style.transform = 'translateX(100%)';
                    setTimeout(() => {
                        document.body.removeChild(notification);
                    }, 300);
                }, 5000);
            }
        }
        
        // ==================== NAVIGATION ====================
        function initializeNavigation() {
            const navLinks = document.querySelectorAll('.navbar-nav a');
            
            function updateActiveNavigation() {
                const sections = document.querySelectorAll('section[id]');
                const scrollPosition = window.scrollY + 100;
                
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.offsetHeight;
                    const sectionId = section.getAttribute('id');
                    
                    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                        navLinks.forEach(link => {
                            link.classList.remove('active');
                            if (link.getAttribute('href') === `#${sectionId}`) {
                                link.classList.add('active');
                            }
                        });
                    }
                });
            }
            
            // Smooth scroll for navigation links
            navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const targetId = link.getAttribute('href').substring(1);
                    const targetElement = document.getElementById(targetId);
                    
                    if (targetElement) {
                        targetElement.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                });
            });
            
            // Update navigation on scroll
            window.addEventListener('scroll', updateActiveNavigation);
            updateActiveNavigation(); // Initial call
        }
        
        // ==================== SKILL BARS ====================
        function initializeSkillBars() {
            const skillBars = document.querySelectorAll('.skill-fill');
            
            const skillObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const width = entry.target.dataset.width;
                        setTimeout(() => {
                            entry.target.style.width = width + '%';
                        }, 500);
                    }
                });
            }, { threshold: 0.5 });
            
            skillBars.forEach(bar => {
                skillObserver.observe(bar);
            });
        }
        
        // ==================== UTILITY FUNCTIONS ====================
        
        // Debounce function for performance optimization
        function debounce(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        }
        
        // Throttle function for scroll events
        function throttle(func, limit) {
            let inThrottle;
            return function() {
                const args = arguments;
                const context = this;
                if (!inThrottle) {
                    func.apply(context, args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            }
        }
        
        // Optimize resize events
        window.addEventListener('resize', debounce(() => {
            // Recalculate layout on resize
            if (canvas) {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
            }
        }, 250));
        
        // Keyboard navigation support
        document.addEventListener('keydown', (e) => {
            // Close modal with Escape key
            if (e.key === 'Escape') {
                const modal = document.getElementById('projectModal');
                if (modal.classList.contains('active')) {
                    modal.classList.remove('active');
                }
            }
            
            // Navigate with arrow keys
            if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                const sections = ['home', 'tech-stack', 'projects', 'experience', 'contact'];
                const currentSection = document.querySelector('.navbar-nav a.active').getAttribute('href').substring(1);
                const currentIndex = sections.indexOf(currentSection);
                
                let nextIndex;
                if (e.key === 'ArrowUp') {
                    nextIndex = currentIndex > 0 ? currentIndex - 1 : sections.length - 1;
                } else {
                    nextIndex = currentIndex < sections.length - 1 ? currentIndex + 1 : 0;
                }
                
                const nextSection = document.getElementById(sections[nextIndex]);
                if (nextSection) {
                    nextSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
        
        // Performance monitoring
        if ('performance' in window) {
            window.addEventListener('load', () => {
                const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
                console.log(`Portfolio loaded in ${loadTime}ms`);
            });
        }
        
        // Service Worker registration for PWA capabilities
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js')
                    .then(registration => {
                        console.log('SW registered: ', registration);
                    })
                    .catch(registrationError => {
                        console.log('SW registration failed: ', registrationError);
                    });
            });
        }