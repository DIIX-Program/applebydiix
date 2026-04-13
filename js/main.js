/**
 * Main Application Logic
 */

const App = {
    state: {
        cart: JSON.parse(localStorage.getItem('apple_template_cart')) || [],
    },

    init: () => {
        App.renderGlobalComponents();
        App.updateCartDisplay();
        App.initAnimations();
    },

    renderGlobalComponents: () => {
        const body = document.body;
        // Inject Navbar
        body.prepend(UI.Navbar());
        // Inject Footer
        const main = document.querySelector('main');
        if (main) {
            main.after(UI.Footer());
        }
    },

    addToCart: (productId, options = {}) => {
        const product = PRODUCTS.find(p => p.id === productId);
        if (!product) return;

        const cartItem = {
            ...product,
            ...options,
            tempId: Date.now() + Math.random().toString(36).substr(2, 9)
        };

        App.state.cart.push(cartItem);
        App.saveCart();
        App.showToast(`Đã thêm ${product.name} vào túi hàng!`);
    },

    removeFromCart: (tempId) => {
        App.state.cart = App.state.cart.filter(item => item.tempId !== tempId);
        App.saveCart();
        // Refresh page if on cart page
        if (window.location.pathname.includes('cart.html')) {
            window.location.reload();
        }
    },

    saveCart: () => {
        localStorage.setItem('apple_template_cart', JSON.stringify(App.state.cart));
        App.updateCartDisplay();
    },

    updateCartDisplay: () => {
        const countEl = document.getElementById('cart-count');
        if (countEl) {
            countEl.textContent = App.state.cart.length;
            countEl.style.display = App.state.cart.length > 0 ? 'flex' : 'none';
        }
    },

    initAnimations: () => {
        // Simple Intersection Observer for reveal items if GSAP is not loaded
        // But we will use GSAP if present
        if (typeof gsap !== 'undefined') {
            gsap.to('.reveal', {
                opacity: 1,
                y: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: ".reveal",
                    start: "top 90%"
                }
            });
        }
    },

    showToast: (message) => {
        const toast = h('div', { 
            className: 'tw-fixed tw-bottom-8 tw-left-1/2 -tw-translate-x-1/2 tw-bg-black tw-text-white tw-px-6 tw-py-3 tw-rounded-full tw-shadow-2xl tw-z-[100] tw-text-sm'
        }, message);
        document.body.appendChild(toast);
        
        if (typeof gsap !== 'undefined') {
            gsap.from(toast, { y: 100, opacity: 0 });
            setTimeout(() => {
                gsap.to(toast, { y: 100, opacity: 0, onComplete: () => toast.remove() });
            }, 3000);
        } else {
            setTimeout(() => toast.remove(), 3000);
        }
    }
};

document.addEventListener('DOMContentLoaded', App.init);
