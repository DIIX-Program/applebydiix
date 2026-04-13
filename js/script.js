// Cart State Management
let cart = JSON.parse(localStorage.getItem('apple_cart')) || [];

function saveCart() {
    localStorage.setItem('apple_cart', JSON.stringify(cart));
    updateCartUI();
}

function addToCart(productId, options = {}) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const cartItem = {
        ...product,
        selectedColor: options.color || product.colors[0],
        selectedStorage: options.storage || (product.storage.length > 0 ? product.storage[0] : null),
        quantity: 1,
        uniqueId: Date.now() + Math.random().toString(36).substr(2, 9)
    };

    cart.push(cartItem);
    saveCart();
    showToast(`Đã thêm ${product.name} vào túi hàng!`);
}

function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function removeFromCart(uniqueId) {
    cart = cart.filter(item => item.uniqueId !== uniqueId);
    saveCart();
}

function updateItemQuantity(uniqueId, quantity) {
    const item = cart.find(i => i.uniqueId === uniqueId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        saveCart();
    }
}

// UI Components Injection
function injectSharedComponents() {
    const navbarHTML = `
    <nav class="navbar navbar-expand-lg fixed-top glass-nav w-full py-2">
        <div class="container px-4">
            <div class="d-flex align-items-center">
                <a class="navbar-brand d-flex align-items-center gap-2" href="index.html">
                    <img src="images/Apple_logo_black.svg.png" alt="Apple" height="24" class="mb-1">
                    <span class="fw-bold tracking-tight">Apple</span>
                </a>
            </div>
            
            <button class="navbar-toggler border-0 focus-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarContent">
                <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
                    <li class="nav-item"><a class="nav-link px-3 small fw-medium" href="store.html">Cửa hàng</a></li>
                    <li class="nav-item"><a class="nav-link px-3 small fw-medium" href="mac.html">Mac</a></li>
                    <li class="nav-item"><a class="nav-link px-3 small fw-medium" href="ipad.html">iPad</a></li>
                    <li class="nav-item"><a class="nav-link px-3 small fw-medium" href="iphone.html">iPhone</a></li>
                    <li class="nav-item"><a class="nav-link px-3 small fw-medium" href="watch.html">Watch</a></li>
                    <li class="nav-item"><a class="nav-link px-3 small fw-medium" href="airpods.html">AirPods</a></li>
                    <li class="nav-item"><a class="nav-link px-3 small fw-medium" href="support.html">Hỗ trợ</a></li>
                </ul>
                <div class="d-flex align-items-center gap-4">
                    <a href="login.html" class="nav-link p-0 hover-scale" title="Đăng nhập">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                            <circle cx="12" cy="7" r="4"></circle>
                        </svg>
                    </a>
                    <a href="cart.html" class="nav-link position-relative p-0 hover-scale" id="bag-icon">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 2L3 6V20C3 20.5304 3.21071 21.0391 3.58579 21.4142C3.96086 21.7893 4.46957 22 5 22H19C19.5304 22 20.0391 21.7893 20.4142 21.4142C20.7893 21.0391 21 20.5304 21 20V6L18 2H6Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M3 6H21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M16 10C16 11.0609 15.5786 12.0783 14.8284 12.8284C14.0783 13.5786 13.0609 14 12 14C10.9391 14 9.92172 13.5786 9.17157 12.8284C8.42143 12.0783 8 11.0609 8 10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span id="cart-count" class="position-absolute translate-middle badge rounded-pill bg-primary" 
                              style="top: 0; left: 100%; font-size: 10px; padding: 3px 6px; ${cart.length === 0 ? 'display:none' : 'display:block'}">
                            ${cart.length}
                        </span>
                    </a>
                </div>
            </div>
        </div>
    </nav>
    `;

    const footerHTML = `
    <footer class="bg-premium-gray pt-5 pb-5 mt-5 border-top">
        <div class="container px-4">
            <div class="row row-cols-2 row-cols-md-4 g-4 mb-5">
                <div class="col">
                    <h6 class="fw-bold mb-3 small uppercase tracking-wider text-muted">Mua sắm và Tìm hiểu</h6>
                    <ul class="list-unstyled mb-0">
                        <li class="mb-2"><a href="store.html" class="text-decoration-none text-muted small hover-black">Cửa hàng</a></li>
                        <li class="mb-2"><a href="mac.html" class="text-decoration-none text-muted small hover-black">Mac</a></li>
                        <li class="mb-2"><a href="ipad.html" class="text-decoration-none text-muted small hover-black">iPad</a></li>
                        <li class="mb-2"><a href="iphone.html" class="text-decoration-none text-muted small hover-black">iPhone</a></li>
                    </ul>
                </div>
                <div class="col">
                    <h6 class="fw-bold mb-3 small uppercase tracking-wider text-muted">Giới thiệu</h6>
                    <ul class="list-unstyled mb-0">
                        <li class="mb-2"><a href="index.html" class="text-decoration-none text-muted small hover-black">Apple là ai?</a></li>
                        <li class="mb-2"><a href="index.html" class="text-decoration-none text-muted small hover-black">Tại sao nên chọn Apple?</a></li>
                        <li class="mb-2"><a href="support.html" class="text-decoration-none text-muted small hover-black">Hỗ trợ khách hàng</a></li>
                    </ul>
                </div>
                <div class="col">
                    <h6 class="fw-bold mb-3 small uppercase tracking-wider text-muted">Tài khoản</h6>
                    <ul class="list-unstyled mb-0">
                        <li class="mb-2"><a href="login.html" class="text-decoration-none text-muted small hover-black">Quản lý Apple ID</a></li>
                        <li class="mb-2"><a href="login.html" class="text-decoration-none text-muted small hover-black">Tài khoản Apple Store</a></li>
                    </ul>
                </div>
                <div class="col">
                    <h6 class="fw-bold mb-3 small uppercase tracking-wider text-muted">Giá trị của Apple</h6>
                    <ul class="list-unstyled mb-0">
                        <li class="mb-2"><a href="#" class="text-decoration-none text-muted small hover-black">Trợ năng</a></li>
                        <li class="mb-2"><a href="#" class="text-decoration-none text-muted small hover-black">Môi trường</a></li>
                        <li class="mb-2"><a href="#" class="text-decoration-none text-muted small hover-black">Quyền riêng tư</a></li>
                    </ul>
                </div>
            </div>
            <div class="pt-4 border-top">
                <p class="small text-muted mb-2">Xem thêm các cách để mua sắm: <a href="#" class="text-primary text-decoration-none">Tìm một Cửa hàng Apple</a> hoặc <a href="#" class="text-primary text-decoration-none">nhà bán lẻ khác</a> gần bạn.</p>
                <div class="d-md-flex justify-content-between align-items-center pt-2">
                    <p class="small text-muted mb-md-0">Bản quyền © 2024 Apple Inc. Bảo lưu mọi quyền.</p>
                    <div class="d-flex gap-3">
                        <a href="#" class="text-decoration-none text-muted small hover-black">Chính sách bảo mật</a>
                        <a href="#" class="text-decoration-none text-muted small hover-black">Điều khoản sử dụng</a>
                    </div>
                </div>
            </div>
        </div>
    </footer>
    `;


    const navContainer = document.getElementById('navbar-placeholder');
    const footerContainer = document.getElementById('footer-placeholder');
    
    if (navContainer) {
        navContainer.innerHTML = navbarHTML;
    }
    if (footerContainer) footerContainer.innerHTML = footerHTML;
}

// Global animations removed Search Logic (moved to store.js)

// Effects & Animations
function initAnimations() {
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        gsap.utils.toArray('.reveal').forEach((elem) => {
            gsap.set(elem, { opacity: 0, y: 30 });
            gsap.to(elem, {
                scrollTrigger: {
                    trigger: elem,
                    start: "top 90%",
                    toggleActions: "play none none none"
                },
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "power2.out"
            });
        });
    }

    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.glass-nav');
        if (nav) {
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        }
    });

    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
            link.classList.add('text-primary');
        }
    });
}

function updateCartUI() {
    const count = document.getElementById('cart-count');
    if (count) {
        count.textContent = cart.length;
        count.style.display = cart.length > 0 ? 'block' : 'none';
    }
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

function showToast(message) {
    // Simple toast notification element
    const toast = document.createElement('div');
    toast.className = 'fixed-bottom mb-4 start-50 translate-middle-x bg-dark text-white px-4 py-2 rounded-pill shadow-lg z-top reveal';
    toast.style.zIndex = '9999';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    gsap.to(toast, { opacity: 1, y: -20, duration: 0.3 });
    setTimeout(() => {
        gsap.to(toast, { opacity: 0, y: 0, duration: 0.3, onComplete: () => toast.remove() });
    }, 3000);
}

// Category Page Logic with Filters
let currentFilters = { series: 'all', maxPrice: 100000000 };

function renderProducts(category) {
    const container = document.getElementById('product-grid');
    if (!container) return;

    let filtered = getProductsByCategory(category, currentFilters);
    
    if (filtered.length === 0) {
        container.innerHTML = `<div class="col-12 text-center py-5"><h3 class="text-muted">Không tìm thấy sản phẩm phù hợp.</h3></div>`;
        return;
    }

    container.innerHTML = filtered.map(p => `
        <div class="col-md-4 mb-5 reveal-in">
            <div class="card-premium h-100 d-flex flex-column" onclick="location.href='product.html?id=${p.id}'">
                <div class="p-4 text-center bg-premium-gray flex-grow-1 d-flex align-items-center justify-content-center">
                    <img src="${p.image}" alt="${p.name}" class="img-fluid h-48 object-contain" onerror="this.src='https://placehold.co/600x400?text=${p.name}'">
                </div>
                <div class="p-4 bg-white">
                    <h4 class="display-card mb-1 fw-bold fs-5">${p.name}</h4>
                    <p class="small text-muted mb-4">${p.tagline}</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <span class="fw-bold text-primary">${formatCurrency(p.price)}</span>
                        <button class="btn-apple py-2 px-4 fs-6">Mua</button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    // Trigger animation for newly rendered products
    if (typeof gsap !== 'undefined') {
        gsap.fromTo('.reveal-in', 
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power2.out" }
        );
    }
}

// Global Event Listeners for Filters
function initFilters() {
    const seriesFilter = document.getElementById('series-filter');
    const priceFilter = document.getElementById('price-range');
    const priceValue = document.getElementById('price-value');

    if (seriesFilter) {
        seriesFilter.addEventListener('change', (e) => {
            currentFilters.series = e.target.value;
            renderProducts(document.body.dataset.category);
        });
    }

    if (priceFilter) {
        priceFilter.addEventListener('input', (e) => {
            currentFilters.maxPrice = parseInt(e.target.value);
            if (priceValue) priceValue.textContent = formatCurrency(currentFilters.maxPrice);
            renderProducts(document.body.dataset.category);
        });
    }
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    injectSharedComponents();
    initAnimations();
    updateCartUI();
    initFilters();

    const pageCategory = document.body.dataset.category;
    if (pageCategory) renderProducts(pageCategory);
});

