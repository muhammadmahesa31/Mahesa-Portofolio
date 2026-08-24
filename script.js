function togglePortfolio(card) {
    const description = card.querySelector('.portfolio-description');
    const title = card.querySelector('.portfolio-title');
    const isVisible = description && description.style.display !== 'none';

    document.querySelectorAll('.portfolio-card-item').forEach(item => {
        item.classList.remove('active');
        item.setAttribute('aria-expanded', 'false');
    });
    document.querySelectorAll('.portfolio-description').forEach(desc => {
        desc.style.display = 'none';
    });
    document.querySelectorAll('.portfolio-title').forEach(title => {
        title.classList.remove('active');
    });

    if (!isVisible && description) {
        description.style.display = 'block';
        card.classList.add('active');
        card.setAttribute('aria-expanded', 'true');
        title.classList.add('active');
    }
}

document.querySelectorAll('.portfolio-card-item').forEach((card) => {
    card.addEventListener('click', (event) => {
        if (event.target.closest('.cover-img, .portfolio-link')) return;
        togglePortfolio(card);
    });

    card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            togglePortfolio(card);
        }
    });
});

const portfolioModal = document.getElementById('portfolioModal');
const portfolioModalImage = document.getElementById('portfolioModalImage');
const closePortfolioModalButton = document.querySelector('.portfolio-modal-close');

function closePortfolioModal() {
    if (!portfolioModal) return;

    portfolioModal.classList.remove('active');
    portfolioModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
}

document.querySelectorAll('.cover-img').forEach((image) => {
    image.addEventListener('click', () => {
        if (!portfolioModal || !portfolioModalImage) return;

        portfolioModalImage.src = image.src;
        portfolioModalImage.alt = image.alt;
        portfolioModal.classList.add('active');
        portfolioModal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('no-scroll');
    });
});

if (closePortfolioModalButton) {
    closePortfolioModalButton.addEventListener('click', closePortfolioModal);
}

if (portfolioModal) {
    portfolioModal.addEventListener('click', (event) => {
        if (event.target === portfolioModal || event.target.classList.contains('portfolio-modal-backdrop')) {
            closePortfolioModal();
        }
    });
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && portfolioModal && portfolioModal.classList.contains('active')) {
        closePortfolioModal();
    }
});

const mobileMenuButton = document.querySelector('.mobile-menu');
const navMenu = document.querySelector('.nav nav');

if (mobileMenuButton && navMenu) {
    mobileMenuButton.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        mobileMenuButton.classList.toggle('active');
    });
}
