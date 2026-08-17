const menuData = [
    {
        id: 1,
        name: 'Ndolé Royal',
        category: 'plats',
        price: 3500,
        description: 'Feuilles de ndolé mijotées avec arachides, crevettes et viande de bœuf',
        icon: '🍛',
        image: '../image/Ndolé Royal.jpeg',
        badge: 'Populaire',
        rating: 5
    },
    {
        id: 2,
        name: 'Escagot Sauté',
        category: 'plats',
        price: 2500,
        description: 'Escargots tendres et savoureusement épicés.',
        icon: '🍗',
        image: '../image/Escagot Sauté.jpeg',
        badge: 'Signature',
        rating: 5
    },
    {
        id: 3,
        name: 'Eru',
        category: 'plats',
        price: 3000,
        description: 'Spécialité du Sud-Ouest, feuilles d\'eru avec viande fumée et crevettes',
        icon: '🥬',
        image: '../image/eru.jpeg',
        rating: 5
    },
    {
        id: 4,
        name: 'Poisson Braisé',
        category: 'plats',
        price: 3500,
        description: 'Poisson frais mariné et grillé, servi avec Plantain frit ou bâton de manioc',
        icon: '🐟',
        image: '../image/Poisson Braisé.jpeg',
        badge: 'Chef\'s Choice',
        rating: 5
    },
    {
        id: 5,
        name: 'Brouillon de porc',
        category: 'plats',
        price: 3000,
        description: 'Porc mijoté, tendre et savoureux.',
        icon: '🍖',
        image: '../image/brouillon.jpeg',
        rating: 5
    },
    {
        id: 6,
        name: 'Koki',
        category: 'plats',
        price: 3500,
        description: 'Gâteau de haricots cuit à la vapeur avec huile de palme',
        icon: '🫘',
        image: '../image/koki.jpeg',
        rating: 4
    },
    {
        id: 7,
        name: 'Sauce Arachide',
        category: 'plats',
        price: 2500,
        description: 'Sauce onctueuse aux arachides avec viande de poulet',
        icon: '🥜',
        image: '../image/sauce arachide.jpeg',
        rating: 5
    },
    {
        id: 8,
        name: 'Okok',
        category: 'plats',
        price: 3000,
        description: 'Feuilles d\'okok avec crevettes séchées et viande fumée',
        icon: '🍲',
        image: '../image/okok.jpeg',
        rating: 4
    },
    {
        id: 9,
        name: 'Miondo',
        category: 'accompagnements',
        price: 500,
        description: 'Bâton de manioc fermenté, accompagnement traditionnel',
        icon: '🌾',
        image: '../image/miondo.jpeg',
        rating: 5
    },
    {
        id: 10,
        name: 'Plantain Frit',
        category: 'accompagnements',
        price: 500,
        description: 'Bananes plantains mûres frites à la perfection',
        icon: '🍌',
        image: '../image/plantain.jpeg',
        rating: 5
    },
    {
        id: 11,
        name: 'Riz Sauté',
        category: 'accompagnements',
        price: 2500,
        description: 'Riz basmati sauté avec condiments verts et épices',
        icon: '🍚',
        image: '../image/riz saute.jpeg',
        rating: 4
    },
    {
        id: 12,
        name: 'Beignet Haricot',
        category: 'accompagnements',
        price: 2000,
        description: 'Beignets croustillants et haricots parfumés.',
        icon: '🌾',
        image: '../image/beignet.jpeg',
        rating: 4
    },
    {
        id: 13,
        name: 'Jus de Bissap',
        category: 'boissons',
        price: 1000,
        description: 'Boisson traditionnelle à base de fleurs d\'hibiscus',
        icon: '🍹',
        image: '../image/jus de bissap.jpeg',
        rating: 5
    },
    {
        id: 14,
        name: 'Jus de Gingembre',
        category: 'boissons',
        price: 1000,
        description: 'Jus de gingembre frais épicé et rafraîchissant',
        icon: '🫚',
        image: '../image/jus de gingimbre.jpeg',
        rating: 5
    },
    {
        id: 15,
        name: 'Jus de Fruits Tropical',
        category: 'boissons',
        price: 1000,
        description: 'Mélange de fruits tropicaux frais (mangue, ananas, passion)',
        icon: '🥭',
        image: '../image/jus naturel.jpeg',
        badge: 'Nouveau',
        rating: 5
    }
];

let cart = [];
let currentFilter = 'all';

// --- Menu display ---
function displayMenu(filter = 'all') {
    const menuGrid = document.getElementById('menuGrid');
    const filtered = filter === 'all' ? menuData : menuData.filter(item => item.category === filter);

    menuGrid.innerHTML = filtered.map(item => `
        <div class="menu-card" data-category="${item.category}">
            <div class="menu-card-image">
                <img src="${item.image}" alt="${item.name}" class="menu-card-photo"
                     onerror="this.style.display='none'">
                <svg width="100%" height="100%" viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" class="menu-card-fallback">
                    <defs>
                        <linearGradient id="menuGrad${item.id}" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style="stop-color:${item.id % 3 === 0 ? '#1a5e1f' : item.id % 3 === 1 ? '#ce1126' : '#fcd116'}"/>
                            <stop offset="100%" style="stop-color:${item.id % 3 === 0 ? '#ce1126' : item.id % 3 === 1 ? '#fcd116' : '#1a5e1f'}"/>
                        </linearGradient>
                    </defs>
                    <rect width="400" height="280" fill="url(#menuGrad${item.id})"/>
                    <circle cx="${150 + (item.id * 10)}" cy="140" r="80" fill="white" opacity="0.1"/>
                    <text x="200" y="180" font-size="140" fill="white" text-anchor="middle">${item.icon}</text>
                </svg>
                ${item.badge ? `<div class="menu-card-badge">${item.badge}</div>` : ''}
            </div>
            <div class="menu-card-content">
                <div class="menu-card-header">
                    <div>
                        <h3 class="menu-card-title">${item.name}</h3>
                        <p class="menu-card-description">${item.description}</p>
                    </div>
                </div>
                <div class="menu-card-footer">
                    <div>
                        <div class="menu-rating">${'⭐'.repeat(item.rating)}</div>
                        <span class="menu-card-price">${item.price} FCFA</span>
                    </div>
                    <button class="add-cart-btn" onclick="addToCart(${item.id}, event)">Ajouter</button>
                </div>
            </div>
        </div>
    `).join('');
}

// --- Filter menu ---
function filterMenu(category, evt) {
    currentFilter = category;
    displayMenu(category);

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    if (evt && evt.target) {
        evt.target.classList.add('active');
    }
}

// --- Add to cart ---
function addToCart(itemId, evt) {
    const item = menuData.find(i => i.id === itemId);
    const existing = cart.find(i => i.id === itemId);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    updateCart();

    if (evt && evt.target) {
        const btn = evt.target;
        const originalText = btn.textContent;
        btn.textContent = '✓ Ajouté';
        btn.style.background = '#2d7a34';
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
        }, 1000);
    }
}

// --- Update cart ---
function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotal = document.getElementById('cartTotal');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartCount.textContent = totalItems;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <div class="cart-empty-icon">🛒</div>
                <p>Votre panier est vide</p>
            </div>
        `;
        cartFooter.style.display = 'none';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-img">${item.icon}</div>
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">${item.price} FCFA</div>
                    <div class="quantity-controls">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
            </div>
        `).join('');
        cartFooter.style.display = 'block';
        cartTotal.textContent = totalPrice.toLocaleString() + ' FCFA';
    }
}

// --- Update quantity ---
function updateQuantity(itemId, change) {
    const item = cart.find(i => i.id === itemId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== itemId);
        }
        updateCart();
    }
}

// --- Cart sidebar ---
function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('open');
    document.getElementById('overlay').classList.toggle('active');
}

// --- Checkout ---
function checkout() {
    if (cart.length === 0) return;

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`🎉 Commande confirmée !\n\nTotal: ${total.toLocaleString()} FCFA\n\nMerci pour votre commande ! Nous la préparons avec soin. 🇨🇲`);

    cart = [];
    updateCart();
    toggleCart();
}

// --- Responsive nav (hamburger) ---
function initNav() {
    const menuBtn = document.getElementById('menu-btn');
    const navMenu = document.getElementById('nav-menu');
    if (!menuBtn || !navMenu) return;

    menuBtn.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('open');
        menuBtn.classList.toggle('open', isOpen);
        menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    // Close the mobile menu after a link is tapped
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            menuBtn.classList.remove('open');
            menuBtn.setAttribute('aria-expanded', 'false');
        });
    });
}

// --- Initialize ---
document.addEventListener('DOMContentLoaded', () => {
    displayMenu();
    initNav();
});