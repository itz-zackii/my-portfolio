// JavaScript for mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const sidebar = document.getElementById('sidebar');

        mobileMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            sidebar.classList.toggle('-translate-x-full');
        });

        document.addEventListener('click', (e) => {
            if (!sidebar.classList.contains('-translate-x-full') && window.innerWidth < 768 && !sidebar.contains(e.target) && e.target !== mobileMenuBtn) {
                 sidebar.classList.add('-translate-x-full');
            }
        });
        
        const navLinks = sidebar.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if(window.innerWidth < 768) {
                    sidebar.classList.add('-translate-x-full');
                }
            });
        });

        // JavaScript for scroll animations
        const sections = document.querySelectorAll('.reveal-section');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                }
            });
        }, {
            threshold: 0.1
        });

        sections.forEach(section => {
            observer.observe(section);
        });

        // JavaScript for interactive skills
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

        // JavaScript for new project scroller
        const scroller = document.getElementById('project-scroller');
        const prevBtn = document.getElementById('project-scroller-prev');
        const nextBtn = document.getElementById('project-scroller-next');

        nextBtn.addEventListener('click', () => {
            const cardWidth = scroller.querySelector('.project-card').clientWidth;
            scroller.scrollBy({ left: cardWidth, behavior: 'smooth' });
        });

        prevBtn.addEventListener('click', () => {
            const cardWidth = scroller.querySelector('.project-card').clientWidth;
            scroller.scrollBy({ left: -cardWidth, behavior: 'smooth' });
        });

        // JavaScript for Project Detail Modal
        const projectLinks = document.querySelectorAll('.project-link');
        const modal = document.getElementById('project-detail-modal');
        const modalImg = document.getElementById('modal-img');
        const modalTitle = document.getElementById('modal-title');
        const modalDescription = document.getElementById('modal-description');
        const closeModalBtn = document.getElementById('close-modal-btn');

        projectLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                modalImg.src = link.dataset.img;
                modalTitle.textContent = link.dataset.title;
                modalDescription.textContent = link.dataset.description;
                modal.classList.remove('hidden');
            });
        });

        function closeModal() {
            modal.classList.add('hidden');
        }

        closeModalBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
