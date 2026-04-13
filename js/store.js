/**
 * Store Page Logic
 * Handles real-time search, category filtering, and product grid rendering.
 * All products are shown by default.
 */

let currentCategory = 'all';
let searchQuery = '';
let currentSort = 'default';

function initStore() {
    const searchInput = document.getElementById('store-search');
    const sortSelect = document.getElementById('store-sort');
    const categoryItems = document.querySelectorAll('.category-filter-item');
    const stickyContainer = document.querySelector('.search-sticky-container');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value.toLowerCase().trim();
            renderStoreProducts();
        });
    }

    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderStoreProducts();
        });
    }

    categoryItems.forEach(item => {
        item.addEventListener('click', () => {
            // Update UI
            categoryItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            // Update State
            currentCategory = item.dataset.category;
            renderStoreProducts();
        });
    });

    // Initial render
    renderStoreProducts();
}

function renderStoreProducts() {
    const grid = document.getElementById('store-product-grid');
    if (!grid) return;

    // Filter products across ALL products
    let filtered = products.filter(p => {
        const matchesCategory = currentCategory === 'all' || p.category === currentCategory;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery) || 
                            p.tagline.toLowerCase().includes(searchQuery) ||
                            p.category.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });

    // Apply Sorting
    if (currentSort === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="col-12 text-center py-5">
                <div class="empty-state-container reveal-item">
                    <h3 class="fw-bold mb-3">Không tìm thấy sản phẩm phù hợp</h3>
                    <p class="text-muted mb-4 fs-5">Thử tìm kiếm với nội dung khác hoặc thay đổi bộ lọc.</p>
                    <button class="btn-apple-outline px-5 py-2" onclick="clearFilters()">Xóa tất cả bộ lọc</button>
                </div>
            </div>
        `;
    } else {
        grid.innerHTML = filtered.map(p => `
            <div class="col-md-6 col-lg-4 mb-5 reveal-item">
                <div class="card-premium h-100 d-flex flex-column" onclick="location.href='product.html?id=${p.id}'">
                    <div class="p-5 text-center bg-premium-gray flex-grow-1 d-flex align-items-center justify-content-center">
                        <img src="${p.image}" alt="${p.name}" class="img-fluid object-contain" style="max-height: 250px;" onerror="this.src='https://placehold.co/600x400?text=${p.name}'">
                    </div>
                    <div class="p-4 bg-white">
                        <h4 class="display-card mb-1 fw-bold fs-5">${p.name}</h4>
                        <p class="small text-muted mb-4">${p.tagline}</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="fw-bold text-primary fs-5">${formatCurrency(p.price)}</span>
                            <button class="btn-apple py-2 px-4 fs-6">Mua</button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Trigger animation for newly rendered products
    if (typeof gsap !== 'undefined') {
        gsap.fromTo('.reveal-item', 
            { opacity: 0, y: 30 },
            { 
                opacity: 1, 
                y: 0, 
                duration: 0.8, 
                stagger: 0.1, 
                ease: "power2.out",
                overwrite: true 
            }
        );
    }
}

function clearFilters() {
    const searchInput = document.getElementById('store-search');
    const sortSelect = document.getElementById('store-sort');
    const categoryItems = document.querySelectorAll('.category-filter-item');
    
    if (searchInput) searchInput.value = '';
    searchQuery = '';
    
    if (sortSelect) sortSelect.value = 'default';
    currentSort = 'default';
    
    categoryItems.forEach(i => {
        i.classList.remove('active');
        if (i.dataset.category === 'all') i.classList.add('active');
    });
    currentCategory = 'all';
    
    renderStoreProducts();
}

// Ensure formatting helper is available or defined
if (typeof formatCurrency === 'undefined') {
    window.formatCurrency = function(amount) {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
    };
}

// Initializing when DOM is ready
document.addEventListener('DOMContentLoaded', initStore);
