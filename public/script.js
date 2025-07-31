// --------------------------------------
// Mobile Menu Toggle
// --------------------------------------
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const sidebar = document.getElementById('sidebar');

if (mobileMenuBtn && sidebar) {
    mobileMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        sidebar.classList.toggle('-translate-x-full');
    });

    document.addEventListener('click', (e) => {
        if (!sidebar.classList.contains('-translate-x-full') &&
            window.innerWidth < 768 &&
            !sidebar.contains(e.target) &&
            e.target !== mobileMenuBtn) {
            sidebar.classList.add('-translate-x-full');
        }
    });

    const navLinks = sidebar.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 768) {
                sidebar.classList.add('-translate-x-full');
            }
        });
    });
}

// --------------------------------------
// Scroll Animations
// --------------------------------------
const sections = document.querySelectorAll('.reveal-section');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
        }
    });
}, { threshold: 0.1 });

sections.forEach(section => observer.observe(section));

// --------------------------------------
// Interactive Skills
// --------------------------------------
const skillCards = document.querySelectorAll('.skill-card');
skillCards.forEach(card => {
    const imageContainer = card.querySelector('.skill-image-container');

    card.addEventListener('mouseenter', () => {
        if (!card.classList.contains('is-pinned')) {
            imageContainer.classList.add('image-visible');
        }
    });

    card.addEventListener('mouseleave', () => {
        if (!card.classList.contains('is-pinned')) {
            imageContainer.classList.remove('image-visible');
        }
    });

    card.addEventListener('click', () => {
        card.classList.toggle('is-pinned');
        if (card.classList.contains('is-pinned')) {
            imageContainer.classList.add('image-visible');
        } else if (!card.matches(':hover')) {
            imageContainer.classList.remove('image-visible');
        }
    });
});

// --------------------------------------
// Project Card Horizontal Scroller
// --------------------------------------
const scroller = document.getElementById('project-scroller');
const prevBtn = document.getElementById('project-scroller-prev');
const nextBtn = document.getElementById('project-scroller-next');

if (scroller && prevBtn && nextBtn) {
    const cardWidth = scroller.querySelector('.project-card')?.clientWidth || 300;

    nextBtn.addEventListener('click', () => {
        scroller.scrollBy({ left: cardWidth, behavior: 'smooth' });
    });

    prevBtn.addEventListener('click', () => {
        scroller.scrollBy({ left: -cardWidth, behavior: 'smooth' });
    });
}

// --------------------------------------
// Project Card Click (Navigate to projects.html)
// --------------------------------------
const projectLinks = document.querySelectorAll('.project-link');

projectLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const projectId = link.dataset.id;
        if (projectId) {
            window.location.href = `projects.html?id=${projectId}`;
        }
    });
});

// --------------------------------------
// Close Modal (if used on homepage)
// --------------------------------------
const modal = document.getElementById('project-detail-modal');
const closeModalBtn = document.getElementById('close-modal-btn');

function closeModal() {
    modal?.classList.add('hidden');
}

if (closeModalBtn && modal) {
    closeModalBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}

// --------------------------------------
// Project Detail Page (projects.html)
// --------------------------------------
const urlParams = new URLSearchParams(window.location.search);
const projectId = urlParams.get('id');

if (projectId && document.getElementById('project-detail-page')) {
    const projectData = {
        "brand-identity": {
            title: "Brand Identity Design",
            image: "https://placehold.co/600x400/0a0a14/F97316?text=Brand+Identity",
            description: "A complete branding package for a tech startup, including logo, guidelines, and assets."
        },
        "ui-redesign": {
            title: "UI Redesign for Mobile App",
            image: "https://placehold.co/600x400/0a0a14/F97316?text=UI+Redesign",
            description: "A mobile-first UI overhaul for a productivity app."
        },
        "poster-series": {
            title: "Poster Series",
            image: "https://placehold.co/600x400/0a0a14/F97316?text=Poster+Series",
            description: "Collection of modern posters with typography and visual storytelling."
        },
        "packaging-design": {
            title: "Packaging Design",
            image: "https://placehold.co/600x400/0a0a14/F97316?text=Packaging+Design",
            description: "Eco-conscious packaging for a skincare brand with custom illustrations."
        },
        "web-design": {
            title: "Web Design Project",
            image: "https://placehold.co/600x400/0a0a14/F97316?text=Web+Design",
            description: "Responsive website design with interactive features and branding."
        }
    };

    const data = projectData[projectId];

    if (data) {
        document.getElementById('project-title').textContent = data.title;
        document.getElementById('project-image').src = data.image;
        document.getElementById('project-description').textContent = data.description;
    } else {
        document.getElementById('project-detail-page').innerHTML = `<p class="text-red-500 text-center">Project not found.</p>`;
    }
}

        // JavaScript for the scroll reveal animation
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Optional: unobserve the element after it has been revealed
                    // observer.unobserve(entry.target); 
                }
            });
        }, {
            root: null, // observes intersections relative to the viewport
            threshold: 0.1 // trigger when 10% of the element is visible
        });

        // Attach the observer to all elements with the .reveal-section class
        document.querySelectorAll('.reveal-section').forEach(section => {
            revealObserver.observe(section);
        });
    