/**
 * Data Layer: Centralized source of truth
 */

const CATEGORIES = [
    { id: 'all', name: 'Tất cả' },
    { id: 'mac', name: 'Mac' },
    { id: 'ipad', name: 'iPad' },
    { id: 'iphone', name: 'iPhone' },
    { id: 'watch', name: 'Watch' }
];

const PRODUCTS = [
    {
        id: 'p1',
        name: 'iPhone 16 Pro',
        tagline: 'Sức mạnh Pro. Titan đỉnh cao.',
        price: 28990000,
        category: 'iphone',
        images: ['https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=800'],
        colors: ['Titan tự nhiên', 'Titan Trắng', 'Titan Đen'],
        storage: ['128GB', '256GB', '512GB', '1TB'],
        description: 'iPhone 16 Pro mới với thiết kế titan cứng cáp, chip A18 Pro mạnh mẽ và nút Camera Control hoàn toàn mới.'
    },
    {
        id: 'p2',
        name: 'MacBook Air M3',
        tagline: 'Mỏng nhẹ. Mạnh mẽ vượt trội.',
        price: 24990000,
        category: 'mac',
        images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800'],
        colors: ['Xám không gian', 'Bạc', 'Vàng'],
        storage: ['256GB', '512GB', '1TB'],
        description: 'Chip M3 mang đến hiệu năng tuyệt vời cho chiếc máy tính xách tay mỏng nhất thế giới.'
    },
    {
        id: 'p3',
        name: 'iPad Pro M4',
        tagline: 'Mạnh mẽ không tưởng. Mỏng đến khó tin.',
        price: 28990000,
        category: 'ipad',
        images: ['https://images.unsplash.com/photo-1544244015-0cd4b3ff28d7?q=80&w=800'],
        colors: ['Xám không gian', 'Bạc'],
        storage: ['256GB', '512GB', '1TB', '2TB'],
        description: 'iPad Pro hoàn toàn mới với màn hình Ultra Retina XDR và chip M4 thế hệ kế tiếp.'
    },
    {
        id: 'p4',
        name: 'Apple Watch Series 10',
        tagline: 'Mọi góc độ đều tỏa sáng.',
        price: 10990000,
        category: 'watch',
        images: ['https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=800'],
        colors: ['Nhôm đen', 'Nhôm bạc', 'Titan'],
        storage: ['64GB'],
        description: 'Màn hình lớn hơn, mỏng hơn và sạc nhanh hơn bao giờ hết trên Apple Watch.'
    }
];
