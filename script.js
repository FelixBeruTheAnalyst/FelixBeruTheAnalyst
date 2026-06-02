// ================================================
// BeruAnalytics — script.js
// Enhanced JavaScript Interactivity
// ================================================

// ── 1. SCROLL PROGRESS BAR ──
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, #1A6B72, #4ecdc4);
    z-index: 9999;
    width: 0%;
    transition: width 0.1s ease;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    progressBar.style.width = `${progress}%`;
});

// ── 2. NAVBAR SCROLL EFFECT ──
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(0, 30, 98, 0.99)';
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.2)';
    } else {
        navbar.style.background = 'rgba(0, 30, 98, 0.97)';
        navbar.style.boxShadow = 'none';
    }
});

// ── 3. MOBILE MENU ──
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.contains('mobile-open');
        if (isOpen) {
            navLinks.classList.remove('mobile-open');
            navLinks.style.cssText = '';
            navToggle.textContent = '☰';
        } else {
            navLinks.classList.add('mobile-open');
            navLinks.style.cssText = `
                display: flex !important;
                flex-direction: column;
                position: absolute;
                top: 68px;
                left: 0;
                right: 0;
                background: rgba(0,30,98,0.99);
                padding: 16px 24px 24px;
                gap: 16px;
                border-bottom: 1px solid rgba(255,255,255,0.1);
                animation: slideDown 0.2s ease;
            `;
            navToggle.textContent = '✕';
        }
    });
}

// ── 4. SMOOTH SCROLL ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            if (navLinks && navLinks.classList.contains('mobile-open')) {
                navLinks.classList.remove('mobile-open');
                navLinks.style.cssText = '';
                if (navToggle) navToggle.textContent = '☰';
            }
        }
    });
});

// ── 5. ANIMATED COUNTERS ──
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const isFloat = String(target).includes('.');
    const suffix = element.dataset.suffix || '';
    const prefix = element.dataset.prefix || '';

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = prefix +
            (isFloat ? current.toFixed(1) : Math.floor(current)) +
            suffix;
    }, 16);
}

// Observe counter elements
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            entry.target.dataset.animated = 'true';
            const target = parseFloat(entry.target.dataset.target);
            if (!isNaN(target)) {
                animateCounter(entry.target, target);
            }
        }
    });
}, { threshold: 0.5 });

// Apply to stat numbers
document.querySelectorAll('.stat-number, .p-stat-number, .about-stat-number, .highlight-number').forEach(el => {
    const text = el.textContent.trim();
    const num = parseFloat(text.replace(/[^0-9.]/g, ''));
    if (!isNaN(num) && num > 0) {
        el.dataset.target = num;
        el.dataset.suffix = text.includes('%') ? '%' : '';
        el.dataset.prefix = text.includes('KES') ? 'KES ' : '';
        el.textContent = '0' + el.dataset.suffix;
        counterObserver.observe(el);
    }
});

// ── 6. ANIMATE ON SCROLL ──
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, i * 80);
            fadeObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(
    '.feature-card, .step, .pricing-card, .about-stat, ' +
    '.skill-category, .project-card, .timeline-item, .project-visual'
).forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    fadeObserver.observe(el);
});

// ── 7. ANIMATE PORTFOLIO BAR FILLS ──
const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bars = entry.target.querySelectorAll('.bar-fill');
            bars.forEach((bar, i) => {
                const targetWidth = bar.style.width;
                bar.style.width = '0%';
                bar.style.transition = `width 1s ease ${i * 0.15}s`;
                setTimeout(() => {
                    bar.style.width = targetWidth;
                }, 100);
            });
            barObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.project-visual').forEach(el => {
    barObserver.observe(el);
});

// ── 8. TYPING EFFECT ──
function typeWriter(element, text, speed = 60) {
    element.textContent = '';
    element.style.borderRight = '2px solid #4ecdc4';
    let i = 0;
    const timer = setInterval(() => {
        element.textContent += text[i];
        i++;
        if (i >= text.length) {
            clearInterval(timer);
            setTimeout(() => {
                element.style.borderRight = 'none';
            }, 1000);
        }
    }, speed);
}

// Apply typing effect to hero highlight text
const heroHighlight = document.querySelector('.highlight');
if (heroHighlight) {
    const originalText = heroHighlight.textContent;
    heroHighlight.textContent = '';
    setTimeout(() => {
        typeWriter(heroHighlight, originalText, 80);
    }, 800);
}

// ── 9. DARK MODE TOGGLE ──
const darkModeBtn = document.createElement('button');
darkModeBtn.innerHTML = '🌙';
darkModeBtn.title = 'Toggle dark mode';
darkModeBtn.style.cssText = `
    position: fixed;
    bottom: 24px;
    right: 24px;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: var(--teal, #1A6B72);
    border: none;
    cursor: pointer;
    font-size: 20px;
    box-shadow: 0 4px 16px rgba(0,0,0,0.2);
    z-index: 999;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
`;

darkModeBtn.addEventListener('mouseenter', () => {
    darkModeBtn.style.transform = 'scale(1.1)';
});
darkModeBtn.addEventListener('mouseleave', () => {
    darkModeBtn.style.transform = 'scale(1)';
});

let isDark = localStorage.getItem('darkMode') === 'true';

function applyDarkMode(dark) {
    if (dark) {
        document.documentElement.style.setProperty('--white', '#0f172a');
        document.documentElement.style.setProperty('--gray-50', '#1e293b');
        document.documentElement.style.setProperty('--gray-100', '#334155');
        document.documentElement.style.setProperty('--gray-200', '#475569');
        document.documentElement.style.setProperty('--gray-800', '#f1f5f9');
        document.documentElement.style.setProperty('--gray-600', '#cbd5e1');
        document.documentElement.style.setProperty('--navy', '#1e3a5f');
        darkModeBtn.innerHTML = '☀️';
        localStorage.setItem('darkMode', 'true');
    } else {
        document.documentElement.style.setProperty('--white', '#ffffff');
        document.documentElement.style.setProperty('--gray-50', '#f8f9fa');
        document.documentElement.style.setProperty('--gray-100', '#f0f2f5');
        document.documentElement.style.setProperty('--gray-200', '#e5e8e8');
        document.documentElement.style.setProperty('--gray-800', '#1A1A2E');
        document.documentElement.style.setProperty('--gray-600', '#555555');
        document.documentElement.style.setProperty('--navy', '#001e62');
        darkModeBtn.innerHTML = '🌙';
        localStorage.setItem('darkMode', 'false');
    }
}

applyDarkMode(isDark);

darkModeBtn.addEventListener('click', () => {
    isDark = !isDark;
    applyDarkMode(isDark);
});

document.body.appendChild(darkModeBtn);

// ── 10. TOAST NOTIFICATIONS ──
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.textContent = message;
    const colors = {
        success: '#1A6B72',
        error: '#e74c3c',
        info: '#3498db'
    };
    toast.style.cssText = `
        position: fixed;
        bottom: 80px;
        right: 24px;
        background: ${colors[type]};
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 600;
        font-family: 'Montserrat', sans-serif;
        box-shadow: 0 4px 16px rgba(0,0,0,0.2);
        z-index: 9998;
        opacity: 0;
        transform: translateX(20px);
        transition: all 0.3s ease;
        max-width: 300px;
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(0)';
    }, 10);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

// Show toast on CTA clicks
document.querySelectorAll('a[href*="streamlit"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const url = btn.href;
        showToast('🚀 Opening BeruAnalytics app...');
        setTimeout(() => {
            window.open(url, '_blank');
        }, 800);
    });
});

document.querySelectorAll('a[href*="mailto"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const url = btn.href;
        showToast('📧 Opening email client...');
        setTimeout(() => {
            window.location.href = url;
        }, 800);
    });
});

document.querySelectorAll('a[href*="github"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const url = btn.href;
        showToast('💻 Opening GitHub profile...');
        setTimeout(() => {
            window.open(url, '_blank');
        }, 800);
    });
});

document.querySelectorAll('a[href*="mailto"]').forEach(btn => {
    btn.addEventListener('click', () => {
        showToast('📧 Opening email client...');
    });
});

document.querySelectorAll('a[href*="github"]').forEach(btn => {
    btn.addEventListener('click', () => {
        showToast('💻 Opening GitHub profile...');
    });
});

// ── 11. ACTIVE NAV ON SCROLL ──
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 100) {
            current = section.getAttribute('id');
        }
    });
    document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
        link.style.borderBottomColor = 'transparent';
        link.style.color = 'rgba(255,255,255,0.8)';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.borderBottomColor = '#1A6B72';
            link.style.color = '#ffffff';
        }
    });
});

// ── 12. PAGE LOAD ANIMATION ──
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.4s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 50);
});

// ── 13. COPY EMAIL ON CLICK ──
document.querySelectorAll('a[href="mailto:berufelix42@gmail.com"]').forEach(link => {
    link.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        navigator.clipboard.writeText('berufelix42@gmail.com').then(() => {
            showToast('📋 Email copied to clipboard!', 'info');
        });
    });
});

console.log('%c📊 BeruAnalytics', 'color:#1A6B72; font-size:20px; font-weight:bold;');
console.log('%cBuilt by Felix Beru Tsinzole | Nairobi, Kenya 🇰🇪', 'color:#555; font-size:12px;');

// ================================================
// PROJECT FILTER
// ================================================

const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const projectCount = document.getElementById('projectCount');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {

        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        let visibleCount = 0;

        projectCards.forEach(card => {
            const categories = card.dataset.category || '';
            const matches = filter === 'all' || categories.includes(filter);

            if (matches) {
                // Show card
                card.classList.remove('hidden', 'fade-out');
                card.classList.add('fade-in');
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';

                // Stagger animation
                setTimeout(() => {
                    card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, visibleCount * 100);

                visibleCount++;
            } else {
                // Hide card with animation
                card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';

                setTimeout(() => {
                    card.classList.add('hidden');
                }, 300);
            }
        });

        // Update count
        if (projectCount) {
            projectCount.textContent = visibleCount;
        }

        // Show toast
        if (filter === 'all') {
            showToast(`📊 Showing all ${visibleCount} projects`);
        } else {
            showToast(`🔍 Showing ${visibleCount} ${filter} project${visibleCount !== 1 ? 's' : ''}`);
        }

        // Update URL without page reload
        const url = new URL(window.location);
        if (filter === 'all') {
            url.searchParams.delete('filter');
        } else {
            url.searchParams.set('filter', filter);
        }
        window.history.pushState({}, '', url);
    });
});

// Apply filter from URL on page load
window.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const savedFilter = params.get('filter');
    if (savedFilter) {
        const btn = document.querySelector(`[data-filter="${savedFilter}"]`);
        if (btn) btn.click();
    }
});

// ================================================
// PROJECT MODAL
// ================================================

class ProjectModal {
    constructor() {
        this.overlay = document.getElementById('modalOverlay');
        this.modal = document.getElementById('projectModal');
        this.content = document.getElementById('modalContent');
        this.closeBtn = document.getElementById('modalClose');

        if (!this.overlay) return;

        this.bindEvents();
        this.addClickHints();
    }

    bindEvents() {
        // Close button
        this.closeBtn.addEventListener('click', () => this.close());

        // Click outside modal
        this.overlay.addEventListener('click', (e) => {
            if (e.target === this.overlay) this.close();
        });

        // Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.close();
        });

        // Project cards
        document.querySelectorAll('.project-card[data-modal="true"]').forEach(card => {
            card.addEventListener('click', (e) => {
                // Don't open if clicking a link
                if (e.target.closest('a') || e.target.closest('.filter-btn')) return;
                this.open(card.dataset);
            });
        });
    }

    addClickHints() {
        document.querySelectorAll('.project-card[data-modal="true"]').forEach(card => {
            const links = card.querySelector('.project-links');
            if (links) {
                const hint = document.createElement('div');
                hint.className = 'click-hint';
                hint.innerHTML = '👆 Click card for full details';
                links.after(hint);
            }
        });
    }

    open(data) {
        // Build modal content
        this.content.innerHTML = `
            <div class="modal-tag">${data.tag || 'Project'}</div>
            <h2 class="modal-title">${data.title || 'Project Details'}</h2>
            <p class="modal-description">${data.description || ''}</p>

            <div class="modal-section">
                <div class="modal-section-title">💡 What I Learned</div>
                <div class="modal-section-text">${data.whatILearned || ''}</div>
            </div>

            <div class="modal-section">
                <div class="modal-section-title">🎯 Impact</div>
                <div class="modal-section-text">${data.impact || ''}</div>
            </div>

            <div class="modal-section">
                <div class="modal-section-title">🛠️ Technologies Used</div>
                <div class="modal-tech">
                    ${(data.tech || '').split(',').map(t =>
                        `<span class="tech-tag">${t.trim()}</span>`
                    ).join('')}
                </div>
            </div>

            <div class="modal-actions">
                ${data.live ? `
                    <a href="${data.live}" target="_blank"
                       class="btn btn-primary">
                        🌐 Live Demo
                    </a>` : ''}
                ${data.github ? `
                    <a href="${data.github}" target="_blank"
                       class="btn btn-outline">
                        💻 View Code
                    </a>` : ''}
            </div>
        `;

        // Show modal
        this.overlay.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Show toast
        showToast(`📋 Viewing: ${data.title}`);
    }

    close() {
        this.overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Initialize modal
const projectModal = new ProjectModal();