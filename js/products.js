// Default products list
const defaultProducts = [
    // IPHONE
    {
        id: 'iphone-17-pro-max',
        category: 'iphone',
        series: 'iphone-17',
        name: 'iPhone 17 Pro Max',
        tagline: 'Kỷ nguyên vượt thời gian.',
        price: 39990000,
        image: 'images/iphone15pro.png',
        colors: ['Titan Pha Lê', 'Titan Ánh Trăng', 'Titan Đen'],
        storage: ['256GB', '512GB', '1TB', '2TB'],
        description: 'iPhone 17 Pro Max định nghĩa lại khả năng của một chiếc điện thoại với màn hình hoàn toàn vô hình và chip A19 Bionic.'
    },
    {
        id: 'iphone-15-pro',
        category: 'iphone',
        series: 'iphone-15',
        name: 'iPhone 15 Pro',
        tagline: 'Titan. Cực bền. Cực nhẹ. Cực Pro.',
        price: 28990000,
        image: 'images/iphone15pro.png',
        colors: ['Titan tự nhiên', 'Titan xanh', 'Titan trắng', 'Titan đen'],
        storage: ['128GB', '256GB', '512GB', '1TB'],
        description: 'iPhone 15 Pro là chiếc iPhone đầu tiên sở hữu thiết kế cấp hàng không vũ trụ.'
    },
    {
        id: 'iphone-14-pro',
        category: 'iphone',
        series: 'iphone-14',
        name: 'iPhone 14 Pro',
        tagline: 'Chuyên nghiệp. Đỉnh cao.',
        price: 24990000,
        image: 'images/iphone15pro.png',
        colors: ['Tím đậm', 'Vàng', 'Bạc', 'Đen'],
        storage: ['128GB', '256GB', '512GB', '1TB'],
        description: 'Dynamic Island – một cách hoàn toàn mới để tương tác với iPhone.'
    },

    // IPAD
    {
        id: 'ipad-pro-m4',
        category: 'ipad',
        series: 'ipad-pro',
        name: 'iPad Pro (M4)',
        tagline: 'Mạnh mẽ không tưởng. Mỏng đến khó tin.',
        price: 28990000,
        image: 'images/ipadpro.png',
        colors: ['Xám không gian', 'Bạc'],
        storage: ['256GB', '512GB', '1TB', '2TB'],
        description: 'Chip M4 mang đến hiệu năng đẳng cấp thế giới cho chiếc iPad mỏng nhất từ trước đến nay.'
    },

    // MAC
    {
        id: 'macbook-pro-m3',
        category: 'mac',
        series: 'mac-pro',
        name: 'MacBook Pro 14"',
        tagline: 'Mạnh mẽ đến kinh ngạc. Đẹp đến sững sờ.',
        price: 39990000,
        image: 'images/macbookpro.png',
        colors: ['Xám không gian', 'Bạc'],
        storage: ['512GB', '1TB', '2TB'],
        description: 'MacBook Pro bứt phá mạnh mẽ với chip M3.'
    },

    // WATCH
    {
        id: 'watch-ultra-2',
        category: 'watch',
        series: 'watch-ultra',
        name: 'Apple Watch Ultra 2',
        tagline: 'Phiêu lưu ở đẳng cấp mới.',
        price: 19990000,
        image: 'images/watchultra.png',
        colors: ['Titan'],
        storage: ['64GB'],
        description: 'Chiếc Apple Watch mạnh mẽ và bền bỉ nhất.'
    },

    // AIRPODS
    {
        id: 'airpods-pro-2',
        category: 'airpods',
        series: 'airpods-pro',
        name: 'AirPods Pro (Thế hệ 2)',
        tagline: 'Tái tạo âm thanh từ gốc rễ.',
        price: 6190000,
        image: 'images/airpodspro.png',
        colors: ['Trắng'],
        storage: [],
        description: 'Chủ Động Khử Tiếng Ồn tốt hơn đến 2 lần.'
    }
];

// Initialize products from localStorage or use default
let products = JSON.parse(localStorage.getItem('apple_products')) || defaultProducts;

function saveProducts() {
    localStorage.setItem('apple_products', JSON.stringify(products));
}

function getProductById(id) {
    return products.find(p => p.id === id);
}

function getProductsByCategory(category, filters = {}) {
    return products.filter(p => {
        if (category !== 'all' && p.category !== category) return false;
        if (filters.series && filters.series !== 'all' && p.series !== filters.series) return false;
        if (filters.maxPrice && p.price > filters.maxPrice) return false;
        return true;
    });
}

// Admin Helpers
function addProduct(product) {
    products.unshift(product);
    saveProducts();
}

function updateProduct(id, updatedProduct) {
    const index = products.findIndex(p => p.id === id);
    if (index !== -1) {
        products[index] = { ...products[index], ...updatedProduct };
        saveProducts();
    }
}

function deleteProduct(id) {
    products = products.filter(p => p.id !== id);
    saveProducts();
}

