document.addEventListener('DOMContentLoaded', () => {
    const listContainer = document.getElementById('admin-product-list');
    const totalCount = document.getElementById('total-products');
    const productForm = document.getElementById('product-form');
    const productModal = new bootstrap.Modal(document.getElementById('productModal'));
    const modalTitle = document.getElementById('modalTitle');

    function renderAdminTable() {
        totalCount.textContent = products.length;
        listContainer.innerHTML = products.map(p => `
            <tr>
                <td>
                    <div class="d-flex align-items-center gap-3">
                        <img src="${p.image}" class="product-img-admin" onerror="this.src='https://placehold.co/100x100?text=Apple'">
                        <div>
                            <p class="fw-bold mb-0">${p.name}</p>
                            <p class="text-xs text-muted mb-0 small">${p.series || p.category}</p>
                        </div>
                    </div>
                </td>
                <td>
                    <span class="badge bg-light text-dark text-capitalize">${p.category}</span>
                </td>
                <td>
                    <span class="fw-bold">${formatCurrency(p.price)}</span>
                </td>
                <td>
                    <span class="status-badge status-active">Đang bán</span>
                </td>
                <td>
                    <div class="d-flex gap-2">
                        <button class="btn btn-sm btn-light rounded-circle p-2 edit-btn" data-id="${p.id}" title="Sửa">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                            </svg>
                        </button>
                        <button class="btn btn-sm btn-light rounded-circle p-2 text-danger delete-btn" data-id="${p.id}" title="Xóa">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');

        // Attach Delete Listeners
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                if (confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
                    deleteProduct(btn.dataset.id);
                    renderAdminTable();
                }
            });
        });

        // Attach Edit Listeners
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const product = getProductById(btn.dataset.id);
                if (product) {
                    modalTitle.textContent = 'Chỉnh sửa Sản phẩm';
                    document.getElementById('edit-id').value = product.id;
                    document.getElementById('pName').value = product.name;
                    document.getElementById('pCategory').value = product.category;
                    document.getElementById('pTagline').value = product.tagline || '';
                    document.getElementById('pPrice').value = product.price;
                    document.getElementById('pImage').value = product.image;
                    document.getElementById('pDesc').value = product.description || '';
                    productModal.show();
                }
            });
        });
    }

    productForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('edit-id').value;
        const newProduct = {
            id: id || 'p-' + Date.now(),
            name: document.getElementById('pName').value,
            category: document.getElementById('pCategory').value,
            tagline: document.getElementById('pTagline').value,
            price: parseInt(document.getElementById('pPrice').value),
            image: document.getElementById('pImage').value,
            description: document.getElementById('pDesc').value,
            colors: ['Mặc định'],
            storage: []
        };

        if (id) {
            updateProduct(id, newProduct);
        } else {
            addProduct(newProduct);
        }

        productModal.hide();
        productForm.reset();
        document.getElementById('edit-id').value = '';
        modalTitle.textContent = 'Thêm Sản phẩm Mới';
        renderAdminTable();
    });

    // Reset form on modal close if needed
    document.getElementById('productModal').addEventListener('hidden.bs.modal', function () {
        productForm.reset();
        document.getElementById('edit-id').value = '';
        modalTitle.textContent = 'Thêm Sản phẩm Mới';
    });

    renderAdminTable();
});

function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}
