/**
 * UI Component Library: Reusable, High Performance
 */

/**
 * Hyperscript helper for clean DOM creation
 * @param {string} tag - HTML tag name
 * @param {object} props - Attributes, events, etc.
 * @param {...any} children - Child elements or strings
 */
const h = (tag, props, ...children) => {
    const el = document.createElement(tag);
    if (props) {
        Object.keys(props).forEach(key => {
            if (key.startsWith('on') && typeof props[key] === 'function') {
                el.addEventListener(key.substring(2).toLowerCase(), props[key]);
            } else if (key === 'className') {
                el.className = props[key];
            } else if (key === 'style' && typeof props[key] === 'object') {
                Object.assign(el.style, props[key]);
            } else {
                el.setAttribute(key, props[key]);
            }
        });
    }
    children.flat().forEach(child => {
        if (!child && child !== 0) return;
        if (typeof child === 'string' || typeof child === 'number') {
            el.appendChild(document.createTextNode(child));
        } else {
            el.appendChild(child);
        }
    });
    return el;
};

const UI = {
    Button: ({ text, type = 'primary', onclick, className = '' }) => {
        const baseClass = type === 'primary' ? 'btn-apple btn-apple-primary' : 'btn-apple btn-apple-outline';
        return h('button', { className: `${baseClass} ${className}`, onclick }, text);
    },

    ProductCard: (product) => {
        return h('div', { className: 'col-md-6 col-lg-3 mb-4' },
            h('div', { 
                className: 'tw-group tw-bg-white tw-rounded-2xl tw-p-6 tw-transition-all tw-duration-500 hover:tw-shadow-xl tw-cursor-pointer',
                onclick: () => location.href = `product-detail.html?id=${product.id}`
            },
                h('div', { className: 'tw-overflow-hidden tw-rounded-xl tw-bg-gray-50 tw-mb-4' },
                    h('img', { 
                        src: product.images[0], 
                        alt: product.name,
                        className: 'tw-w-full tw-h-64 tw-object-contain tw-transition-transform tw-duration-700 group-hover:tw-scale-105',
                        loading: 'lazy'
                    })
                ),
                h('div', { className: 'tw-space-y-1' },
                    h('span', { className: 'tw-text-xs tw-text-orange-600 tw-font-semibold tw-uppercase' }, 'Mới'),
                    h('h3', { className: 'tw-text-xl tw-font-bold' }, product.name),
                    h('p', { className: 'tw-text-sm tw-text-gray-500' }, product.tagline),
                    h('div', { className: 'tw-pt-4 tw-flex tw-justify-between tw-items-center' },
                        h('span', { className: 'tw-font-bold' }, 
                            new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)
                        ),
                        h('span', { className: 'tw-text-blue-600 tw-font-medium' }, 'Mua →')
                    )
                )
            )
        );
    },

    Navbar: () => {
        return h('nav', { className: 'nav-glass tw-fixed tw-top-0 tw-w-full tw-z-50 tw-py-3' },
            h('div', { className: 'container tw-flex tw-justify-between tw-items-center' },
                h('a', { href: 'index.html', className: 'tw-text-xl tw-font-bold tw-tracking-tight' }, 'Apple Store'),
                h('div', { className: 'tw-hidden md:tw-flex tw-gap-8' },
                    h('a', { href: 'products.html', className: 'tw-text-sm tw-font-medium hover:tw-text-blue-600' }, 'Cửa hàng'),
                    h('a', { href: '#', className: 'tw-text-sm tw-font-medium hover:tw-text-blue-600' }, 'Mac'),
                    h('a', { href: '#', className: 'tw-text-sm tw-font-medium hover:tw-text-blue-600' }, 'iPad'),
                    h('a', { href: '#', className: 'tw-text-sm tw-font-medium hover:tw-text-blue-600' }, 'iPhone'),
                    h('a', { href: '#', className: 'tw-text-sm tw-font-medium hover:tw-text-blue-600' }, 'Hỗ trợ')
                ),
                h('div', { className: 'tw-flex tw-items-center tw-gap-6' },
                    h('a', { href: 'cart.html', className: 'tw-relative' },
                        'Túi',
                        h('span', { 
                            id: 'cart-count',
                            className: 'tw-absolute -tw-top-2 -tw-right-3 tw-bg-blue-600 tw-text-white tw-text-[10px] tw-w-4 tw-h-4 tw-rounded-full tw-flex tw-items-center tw-justify-center'
                        }, '0')
                    ),
                    h('a', { href: 'admin.html', className: 'tw-text-xs tw-text-gray-400' }, 'Admin')
                )
            )
        );
    },

    Footer: () => {
        return h('footer', { className: 'tw-bg-gray-50 tw-pt-16 tw-pb-8 tw-mt-20' },
            h('div', { className: 'container' },
                h('div', { className: 'row' },
                    h('div', { className: 'col-md-3 mb-8' },
                        h('h4', { className: 'tw-font-bold tw-mb-4' }, 'Mua sắm'),
                        h('ul', { className: 'tw-space-y-2 tw-text-sm tw-text-gray-500' },
                            h('li', {}, 'Cửa hàng'),
                            h('li', {}, 'Mac'),
                            h('li', {}, 'iPhone')
                        )
                    ),
                    h('div', { className: 'col-md-3 mb-8' },
                        h('h4', { className: 'tw-font-bold tw-mb-4' }, 'Tài khoản'),
                        h('ul', { className: 'tw-space-y-2 tw-text-sm tw-text-gray-500' },
                            h('li', {}, 'Quản lý Apple ID'),
                            h('li', {}, 'Tài khoản Apple Store')
                        )
                    )
                ),
                h('div', { className: 'tw-border-t tw-pt-8 tw-text-xs tw-text-gray-400' },
                    'Bản quyền © 2024 Apple Inc. Bảo lưu mọi quyền.'
                )
            )
        );
    }
};
