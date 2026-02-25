/* ============================================================
   MAIN.JS — MD. RAKIB HASAN PORTFOLIO
   Particles • Typed Effect • Charts • Dark Mode • Scroll
   Custom Cursor • Preloader • Counters • Modal • GSAP
   ============================================================ */

// =============================================
//  PRELOADER
// =============================================
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('loaded');
        // Init AOS after preloader hides
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 80,
        });
        // Start GSAP animations
        initGSAPAnimations();
    }, 1500);
});

// =============================================
//  PARTICLES BACKGROUND (Canvas)
// =============================================
(function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null, radius: 150 };
    let animationId;

    function resize() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.8;
            this.speedY = (Math.random() - 0.5) * 0.8;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            // Bounce off edges
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
            // Mouse interaction
            if (mouse.x !== null) {
                const dx = this.x - mouse.x;
                const dy = this.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < mouse.radius) {
                    const force = (mouse.radius - dist) / mouse.radius;
                    this.x += dx * force * 0.02;
                    this.y += dy * force * 0.02;
                }
            }
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 245, 255, ${this.opacity})`;
            ctx.fill();
        }
    }

    function createParticles() {
        particles = [];
        const count = Math.min((canvas.width * canvas.height) / 8000, 150);
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }

    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    const opacity = (1 - dist / 120) * 0.15;
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(0, 245, 255, ${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        drawConnections();
        animationId = requestAnimationFrame(animate);
    }

    window.addEventListener('resize', () => {
        resize();
        createParticles();
    });

    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });

    canvas.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    resize();
    createParticles();
    animate();
})();

// =============================================
//  TYPED.JS EFFECT (Vanilla Implementation)
// =============================================
(function initTyped() {
    const el = document.getElementById('typed-output');
    if (!el) return;
    const strings = [
        'Software Engineer',
        'AI Researcher',
        'Frontend Developer',
        'CSE Graduate',
    ];
    let stringIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typeSpeed = 80;
    const deleteSpeed = 40;
    const pauseTime = 2000;

    function type() {
        const current = strings[stringIndex];
        if (isDeleting) {
            el.textContent = current.substring(0, charIndex - 1);
            charIndex--;
        } else {
            el.textContent = current.substring(0, charIndex + 1);
            charIndex++;
        }

        let delay = isDeleting ? deleteSpeed : typeSpeed;

        if (!isDeleting && charIndex === current.length) {
            delay = pauseTime;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            stringIndex = (stringIndex + 1) % strings.length;
            delay = 300;
        }

        setTimeout(type, delay);
    }

    type();
})();

// =============================================
//  CUSTOM CURSOR
// =============================================
(function initCursor() {
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = mouseX + 'px';
        dot.style.top = mouseY + 'px';
    });

    function animateRing() {
        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;
        ring.style.left = ringX + 'px';
        ring.style.top = ringY + 'px';
        requestAnimationFrame(animateRing);
    }
    animateRing();

    // Scale ring on interactive elements
    document.querySelectorAll('a, button, .project-card, .glass-card, .skill-tag').forEach(el => {
        el.addEventListener('mouseenter', () => {
            ring.style.width = '50px';
            ring.style.height = '50px';
            ring.style.borderColor = '#bf00ff';
            dot.style.transform = 'translate(-50%,-50%) scale(1.5)';
        });
        el.addEventListener('mouseleave', () => {
            ring.style.width = '40px';
            ring.style.height = '40px';
            ring.style.borderColor = '#00f5ff';
            dot.style.transform = 'translate(-50%,-50%) scale(1)';
        });
    });
})();

// =============================================
//  SCROLL PROGRESS BAR
// =============================================
(function initScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = (scrollTop / scrollHeight) * 100;
        bar.style.width = progress + '%';
    });
})();

// =============================================
//  NAVBAR SCROLL STATE & ACTIVE LINK
// =============================================
(function initNavbar() {
    const nav = document.getElementById('navbar');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Scrolled state
        if (window.scrollY > 50) {
            nav.classList.add('nav-scrolled');
        } else {
            nav.classList.remove('nav-scrolled');
        }

        // Active section
        let current = '';
        sections.forEach(section => {
            const top = section.offsetTop - 150;
            if (window.scrollY >= top) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
})();

// =============================================
//  MOBILE MENU
// =============================================
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn?.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

function closeMobileMenu() {
    mobileMenuBtn?.classList.remove('active');
    mobileMenu?.classList.remove('open');
    document.body.style.overflow = '';
}

// =============================================
//  DARK / LIGHT MODE TOGGLE
// =============================================
(function initThemeToggle() {
    const toggle = document.getElementById('theme-toggle');
    const circle = document.getElementById('theme-toggle-circle');
    const html = document.documentElement;

    // Check saved preference
    const saved = localStorage.getItem('theme');
    if (saved === 'light') {
        html.classList.remove('dark');
        circle.innerHTML = '☀️';
        circle.style.transform = 'translateX(24px)';
    }

    toggle?.addEventListener('click', () => {
        html.classList.toggle('dark');
        const isDark = html.classList.contains('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        circle.innerHTML = isDark ? '🌙' : '☀️';
        circle.style.transform = isDark ? 'translateX(0)' : 'translateX(24px)';
    });
})();

// =============================================
//  BACK TO TOP BUTTON
// =============================================
(function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });
    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
})();

// =============================================
//  ANIMATED COUNTERS
// =============================================
(function initCounters() {
    const counters = document.querySelectorAll('.counter');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target);
                let current = 0;
                const increment = target / 60;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    el.textContent = Math.floor(current);
                }, 30);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
})();

// =============================================
//  CHART.JS — Skills Charts
// =============================================
(function initCharts() {
    // Wait for Chart.js
    if (typeof Chart === 'undefined') {
        setTimeout(initCharts, 200);
        return;
    }

    // Common chart options for dark theme
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.font.family = "'Inter', sans-serif";

    // ---- Radar Chart ----
    const radarCtx = document.getElementById('skills-radar-chart');
    if (radarCtx) {
        new Chart(radarCtx, {
            type: 'radar',
            data: {
                labels: ['Frontend', 'Backend', 'AI / ML', 'Database', 'DevOps', 'Research'],
                datasets: [{
                    label: 'Proficiency',
                    data: [90, 70, 85, 75, 65, 88],
                    backgroundColor: 'rgba(0, 245, 255, 0.1)',
                    borderColor: '#00f5ff',
                    borderWidth: 2,
                    pointBackgroundColor: '#00f5ff',
                    pointBorderColor: '#00f5ff',
                    pointRadius: 4,
                    pointHoverRadius: 6,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: { display: false },
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            stepSize: 20,
                            display: false,
                        },
                        grid: {
                            color: 'rgba(148, 163, 184, 0.1)',
                        },
                        angleLines: {
                            color: 'rgba(148, 163, 184, 0.1)',
                        },
                        pointLabels: {
                            font: { size: 12, family: "'Space Grotesk', sans-serif", weight: 500 },
                            color: '#a5b4fc',
                        }
                    }
                },
            }
        });
    }

    // ---- Bar Chart ----
    const barCtx = document.getElementById('skills-bar-chart');
    if (barCtx) {
        new Chart(barCtx, {
            type: 'bar',
            data: {
                labels: ['JavaScript', 'Python', 'C++', 'C#', 'PHP', 'SQL', 'HTML/CSS'],
                datasets: [{
                    label: 'Skill Level',
                    data: [90, 85, 75, 70, 72, 78, 95],
                    backgroundColor: [
                        'rgba(0, 245, 255, 0.6)',
                        'rgba(191, 0, 255, 0.6)',
                        'rgba(255, 0, 229, 0.6)',
                        'rgba(59, 130, 246, 0.6)',
                        'rgba(0, 255, 136, 0.6)',
                        'rgba(251, 191, 36, 0.6)',
                        'rgba(99, 102, 241, 0.6)',
                    ],
                    borderColor: [
                        '#00f5ff',
                        '#bf00ff',
                        '#ff00e5',
                        '#3b82f6',
                        '#00ff88',
                        '#fbbf24',
                        '#6366f1',
                    ],
                    borderWidth: 1,
                    borderRadius: 6,
                    barPercentage: 0.6,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                indexAxis: 'y',
                plugins: {
                    legend: { display: false },
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        max: 100,
                        grid: { color: 'rgba(148, 163, 184, 0.08)' },
                        ticks: { font: { size: 11 } },
                    },
                    y: {
                        grid: { display: false },
                        ticks: {
                            font: { size: 12, family: "'Space Grotesk', sans-serif", weight: 500 },
                            color: '#a5b4fc',
                        }
                    }
                }
            }
        });
    }
})();

// =============================================
//  PROJECT MODAL
// =============================================
const projects = [
    {
        title: 'Wanderlust Travel',
        tech: ['PHP', 'Bootstrap', 'Modern Web Technologies'],
        description: 'Comprehensive travel agency website with air ticketing, tour packages, hostel reservations, and visa services. Features a user-friendly booking interface, payment integration, and admin dashboard for managing all travel services.',
        features: [
            'Air ticket booking system',
            'Tour package management',
            'Hostel reservation system',
            'Visa service integration',
            'Responsive design',
        ],
        image: 'assets/images/project-travel.jpg',
        github: 'https://github.com/rakibhjoy',
        demo: '#',
    },
    {
        title: 'Smart Parking Management System',
        tech: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript', 'Chart.js', 'Local Storage'],
        description: 'Responsive smart parking system with automatic license plate recognition, gate control, role-based access, interactive parking maps, and real-time slot management.',
        features: [
            'Automatic license plate recognition',
            'Smart gate control system',
            'Role-based access control',
            'Interactive parking maps',
            'Real-time slot management',
            'Analytics dashboard with Chart.js',
        ],
        image: 'assets/images/project-parking.jpg',
        github: 'https://github.com/rakibhjoy',
        demo: '#',
    },
    {
        title: 'Inventory & Sales Dashboard',
        tech: ['React 19', 'Vite'],
        description: 'Modern responsive dashboard for product, stock, supplier, customer, and sales management. Features real-time data visualization, inventory tracking, and comprehensive reporting.',
        features: [
            'Product management system',
            'Stock tracking and alerts',
            'Supplier management',
            'Customer database',
            'Sales analytics',
            'Modern React 19 with Vite',
        ],
        image: 'assets/images/project-dashboard.jpg',
        github: 'https://github.com/rakibhjoy',
        demo: '#',
    },
    {
        title: 'Zero Hunger NGO System',
        tech: ['JavaScript', 'C#', 'ASP.NET Web API'],
        description: 'Web-based system to automate food collection and distribution for NGOs with restaurant requests and employee tracking. Helps bridge the gap between food surplus and food scarcity.',
        features: [
            'Food collection automation',
            'Distribution tracking',
            'Restaurant partnership requests',
            'Employee management',
            'Real-time inventory',
            'RESTful API backend',
        ],
        image: 'assets/images/project-hunger.jpg',
        github: 'https://github.com/rakibhjoy',
        demo: '#',
    },
];

function openProjectModal(index) {
    const modal = document.getElementById('project-modal');
    const content = document.getElementById('modal-content');
    const project = projects[index];
    if (!project) return;

    document.getElementById('modal-title').textContent = project.title;
    document.getElementById('modal-description').textContent = project.description;

    // Tech tags
    const techContainer = document.getElementById('modal-tech');
    techContainer.innerHTML = project.tech.map(t =>
        `<span class="inline-block px-3 py-1 bg-primary-500/10 text-primary-400 text-xs rounded-full border border-primary-500/20">${t}</span>`
    ).join('');

    // Features
    const featuresContainer = document.getElementById('modal-features');
    featuresContainer.innerHTML = `
        <h4 class="text-sm font-semibold text-gray-300 mb-3">Key Features</h4>
        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${project.features.map(f => `<li class="flex items-center gap-2 text-gray-400 text-sm"><i class="fa-solid fa-check-circle text-neon-cyan text-xs"></i>${f}</li>`).join('')}
        </ul>
    `;

    // Image
    const imgEl = document.getElementById('modal-image');
    imgEl.src = project.image;
    imgEl.alt = project.title;

    // Links
    document.getElementById('modal-github').href = project.github;
    document.getElementById('modal-demo').href = project.demo;

    // Show modal
    modal.classList.remove('opacity-0', 'pointer-events-none');
    modal.classList.add('opacity-100', 'pointer-events-auto');
    content.style.transform = 'scale(1)';
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    const content = document.getElementById('modal-content');
    modal.classList.add('opacity-0', 'pointer-events-none');
    modal.classList.remove('opacity-100', 'pointer-events-auto');
    content.style.transform = 'scale(0.9)';
    document.body.style.overflow = '';
}

// Close modal on Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
});

// =============================================
//  CONTACT FORM (Formspree / basic handling)
// =============================================
(function initContactForm() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form);

        try {
            const res = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' },
            });

            if (res.ok) {
                status.textContent = '✅ Message sent successfully! I will get back to you soon.';
                status.className = 'text-center text-sm text-neon-green mt-4';
                status.classList.remove('hidden');
                form.reset();
            } else {
                throw new Error('Failed');
            }
        } catch {
            status.textContent = '❌ Something went wrong. Please try again or email me directly.';
            status.className = 'text-center text-sm text-red-400 mt-4';
            status.classList.remove('hidden');
        }

        setTimeout(() => status.classList.add('hidden'), 5000);
    });
})();

// =============================================
//  GSAP SCROLL ANIMATIONS
// =============================================
function initGSAPAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    // Parallax for section backgrounds
    gsap.utils.toArray('.glass-card').forEach(card => {
        gsap.fromTo(card, {
            y: 30,
            opacity: 0.8,
        }, {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                toggleActions: 'play none none none',
            }
        });
    });

    // Skill tags stagger animation
    gsap.utils.toArray('.skill-tag').forEach((tag, i) => {
        gsap.fromTo(tag, {
            scale: 0.8,
            opacity: 0,
        }, {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            delay: i * 0.03,
            ease: 'back.out(1.7)',
            scrollTrigger: {
                trigger: tag,
                start: 'top 95%',
                toggleActions: 'play none none none',
            }
        });
    });

    // Timeline items
    gsap.utils.toArray('.timeline-item').forEach((item, i) => {
        gsap.fromTo(item, {
            x: i % 2 === 0 ? -50 : 50,
            opacity: 0,
        }, {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none none',
            }
        });
    });
}

// =============================================
//  FOOTER YEAR
// =============================================
(function setYear() {
    const el = document.getElementById('current-year');
    if (el) el.textContent = new Date().getFullYear();
})();

// =============================================
//  SMOOTH SCROLL FOR ALL ANCHOR LINKS
// =============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});
