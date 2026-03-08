/**
 * Maaz Cosmetic Store - Main JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    initStickyHeader();
    initScrollAnimations();
    initCartDrawer();
    initProductGallery();
    initTabs();
    initQuantitySelectors();
});

/**
 * Sticky Header implementation
 */
function initStickyHeader() {
    const header = document.querySelector('.header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle (placeholder for future implementation)
    const menuBtn = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
}

/**
 * Scroll Animations using Intersection Observer
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right, .zoom-in');

    if (!animatedElements.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));
}

/**
 * Mock Cart Drawer Functionality
 */
function initCartDrawer() {
    const cartBtns = document.querySelectorAll('.cart-toggle');
    const cartDrawer = document.querySelector('.cart-drawer');
    const cartOverlay = document.querySelector('.cart-overlay');
    const cartClose = document.querySelector('.cart-close');
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    const cartCountIndicator = document.querySelector('.cart-count');

    let cartCount = 0;

    function toggleCart() {
        if (!cartDrawer) return;
        cartDrawer.classList.toggle('open');
        if (cartOverlay) cartOverlay.classList.toggle('open');
        document.body.style.overflow = cartDrawer.classList.contains('open') ? 'hidden' : '';
    }

    if (cartBtns) cartBtns.forEach(btn => btn.addEventListener('click', (e) => {
        e.preventDefault();
        toggleCart();
    }));

    if (cartClose) cartClose.addEventListener('click', toggleCart);
    if (cartOverlay) cartOverlay.addEventListener('click', toggleCart);

    // Add to cart animation
    if (addToCartBtns) {
        addToCartBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();

                // Button animation state
                const originalText = btn.innerHTML;
                btn.innerHTML = 'Added! ✓';
                btn.disabled = true;

                cartCount++;
                if (cartCountIndicator) {
                    cartCountIndicator.textContent = cartCount;
                }

                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                    toggleCart();
                }, 800);
            });
        });
    }
}

/**
 * Single Product page gallery with zoom functionality
 */
function initProductGallery() {
    const mainImage = document.querySelector('.product-main-image img');
    const thumbnails = document.querySelectorAll('.product-thumbnail');
    const imageContainer = document.querySelector('.product-img-container');

    if (!mainImage || !thumbnails.length) return;

    // Thumbnail clicking
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function () {
            // Remove active class from all
            thumbnails.forEach(t => t.classList.remove('active'));
            // Add to current
            this.classList.add('active');
            // Change main image with a slight fade
            mainImage.style.opacity = '0.5';
            setTimeout(() => {
                mainImage.src = this.querySelector('img').src;
                mainImage.style.opacity = '1';
            }, 150);
        });
    });

    // Simple image zoom effect on hover
    if (imageContainer) {
        imageContainer.addEventListener('mousemove', function (e) {
            const { left, top, width, height } = this.getBoundingClientRect();
            const x = (e.clientX - left) / width * 100;
            const y = (e.clientY - top) / height * 100;

            mainImage.style.transformOrigin = `${x}% ${y}%`;
            mainImage.style.transform = 'scale(1.5)';
        });

        imageContainer.addEventListener('mouseleave', function () {
            mainImage.style.transformOrigin = 'center';
            mainImage.style.transform = 'scale(1)';
        });
    }
}

/**
 * Product description tabs (Ingredients, Benefits, Reviews)
 */
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-pane');

    if (!tabBtns.length || !tabContents.length) return;

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-tab');

            // Remove active from all
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Set active
            btn.classList.add('active');
            document.getElementById(targetId).classList.add('active');
        });
    });
}

/**
 * Quantity selectors for cart/product pages
 */
function initQuantitySelectors() {
    const qtyWrappers = document.querySelectorAll('.quantity-selector');

    if (!qtyWrappers.length) return;

    qtyWrappers.forEach(wrapper => {
        const btnMinus = wrapper.querySelector('.qty-minus');
        const btnPlus = wrapper.querySelector('.qty-plus');
        const input = wrapper.querySelector('.qty-input');

        if (!btnMinus || !btnPlus || !input) return;

        btnMinus.addEventListener('click', () => {
            let val = parseInt(input.value);
            if (val > 1) {
                input.value = val - 1;
            }
        });

        btnPlus.addEventListener('click', () => {
            let val = parseInt(input.value);
            input.value = val + 1;
        });
    });
}
