// Данные меню
const menuItems = [
    { id: 1, name: 'Цомян', category: 'noodles', price: 2500, description: 'Тянутая вручную лапша с говядиной и овощами', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=500', rating: 4.8 },
    { id: 2, name: 'Манты', category: 'manty', price: 2200, description: 'Традиционное блюдо на пару с мясной начинкой', image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=500', rating: 4.9 },
    { id: 3, name: 'Пицца Пепперони', category: 'pizza', price: 3200, description: 'Горячая пицца с колбасками и сыром', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=500', rating: 4.5 },
    { id: 4, name: 'Блины с бананом', category: 'dessert', price: 1500, description: 'Нежные блинчики с бананом и шоколадом', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=500', rating: 4.7 },
    { id: 5, name: 'Лагман', category: 'noodles', price: 2800, description: 'Широкая лапша с пряным соусом и мясом', image: 'https://images.unsplash.com/photo-1612874742237-6526221fcf4f?q=80&w=500', rating: 4.6 },
    { id: 6, name: 'Манты с картошкой', category: 'manty', price: 1800, description: 'Манты с картофелем и луком', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab54a0f?q=80&w=500', rating: 4.4 },
    { id: 7, name: 'Маргарита', category: 'pizza', price: 2800, description: 'Классическая пицца с моцареллой и помидорами', image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=500', rating: 4.7 },
    { id: 8, name: 'Тирамису', category: 'dessert', price: 1200, description: 'Итальянский десерт с маскарпоне и какао', image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=500', rating: 4.8 }
];

const blogPosts = [
    { id: 1, title: 'История лапши в Китае', date: '15.04.2026', description: 'Узнайте о богатой истории лапши и её роли в китайской культуре', image: 'https://images.unsplash.com/photo-1612874742237-6526221fcf4f?q=80&w=500' },
    { id: 2, title: 'Как готовить манты дома', date: '10.04.2026', description: 'Пошаговый рецепт приготовления традиционных мантов', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab54a0f?q=80&w=500' },
    { id: 3, title: 'Полезные свойства лапши', date: '05.04.2026', description: 'Чем полезна лапша и какие питательные вещества она содержит', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=500' }
];

// Корзина
let cart = [];

// Инициализация
document.addEventListener('DOMContentLoaded', function() {
    renderMenu('all');
    renderBlog();
    renderRatings();
    setupEventListeners();
});

// Отрисовка меню
function renderMenu(filter = 'all') {
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = '';
    
    const filtered = filter === 'all' ? menuItems : menuItems.filter(item => item.category === filter);
    
    filtered.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="card-info">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="price-tag">${item.price} ₸</div>
                <button class="add-btn" onclick="addToCart(${item.id})">Добавить в корзину</button>
            </div>
        `;
        menuGrid.appendChild(card);
    });
}

// Добавление в корзину
function addToCart(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    const existingItem = cart.find(i => i.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    
    updateCartCount();
    showNotification('Добавлено в корзину!');
}

// Удаление из корзины
function removeFromCart(itemId) {
    cart = cart.filter(i => i.id !== itemId);
    updateCartUI();
    updateCartCount();
}

// Изменение количества
function changeQuantity(itemId, newQuantity) {
    const item = cart.find(i => i.id === itemId);
    if (item) {
        item.quantity = Math.max(1, newQuantity);
        updateCartUI();
        updateCartCount();
    }
}

// Обновление счётчика корзины
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

// Открытие корзины
document.getElementById('cartBtn').addEventListener('click', function() {
    document.getElementById('cartModal').style.display = 'block';
    updateCartUI();
});

// Закрытие корзины
function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}

// Обновление интерфейса корзины
function updateCartUI() {
    const cartItems = document.getElementById('cartItems');
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #999;">Корзина пуста</p>';
    } else {
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.price} ₸ × ${item.quantity}</p>
                </div>
                <div class="cart-item-controls">
                    <button onclick="changeQuantity(${item.id}, ${item.quantity - 1})">−</button>
                    <span style="font-weight: bold;">${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    <button onclick="removeFromCart(${item.id})" style="background: #ff6b6b;">🗑</button>
                </div>
                <div class="cart-item-price">${item.price * item.quantity} ₸</div>
            `;
            cartItems.appendChild(cartItem);
        });
    }
    
    updateCartSummary();
}

// Обновление суммы корзины
function updateCartSummary() {
    const sum = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    document.getElementById('cartSum').textContent = sum + ' ₸';
    document.getElementById('cartTotal').textContent = sum + ' ₸';
}

// Калькулятор доставки
function setupEventListeners() {
    document.getElementById('sumInput').addEventListener('input', calculateDelivery);
    document.getElementById('distanceInput').addEventListener('change', calculateDelivery);
    
    // Фильтры
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            renderMenu(this.dataset.filter);
        });
    });
    
    // Закрытие модали при клике снаружи
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('cartModal');
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

function calculateDelivery() {
    const sum = parseFloat(document.getElementById('sumInput').value) || 0;
    const distanceSelect = document.getElementById('distanceInput');
    const deliveryPrices = [0, 300, 500, 800];
    const deliveryPrice = deliveryPrices[distanceSelect.selectedIndex];
    
    const total = sum + deliveryPrice;
    
    document.getElementById('deliveryPrice').textContent = deliveryPrice + ' ₸';
    document.getElementById('totalPrice').textContent = total + ' ₸';
    
    // Обновляем и в корзине
    if (cart.length > 0) {
        const cartSum = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        document.getElementById('cartDelivery').textContent = deliveryPrice + ' ₸';
        document.getElementById('cartTotal').textContent = (cartSum + deliveryPrice) + ' ₸';
    }
}

// Оформление заказа
function makeOrder() {
    const sum = parseFloat(document.getElementById('sumInput').value) || 0;
    if (sum === 0) {
        alert('Пожалуйста, введите сумму заказа');
        return;
    }
    
    const total = parseFloat(document.getElementById('totalPrice').textContent);
    const phone = '+77781234567';
    const message = `Здравствуйте! Хотелось бы заказать блюдо на сумму ${total} ₸`;
    
    window.open(`https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`);
}

function checkoutCart() {
    if (cart.length === 0) {
        alert('Корзина пуста');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const items = cart.map(item => `${item.name} (${item.quantity}x${item.price}₸)`).join(', ');
    const phone = '+77781234567';
    const message = `Заказ: ${items}. Итого: ${total} ₸`;
    
    window.open(`https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`);
    cart = [];
    updateCartCount();
    updateCartUI();
    closeCart();
}

// Отрисовка блога
function renderBlog() {
    const blogGrid = document.querySelector('.blog-grid');
    blogGrid.innerHTML = '';
    
    blogPosts.forEach(post => {
        const card = document.createElement('div');
        card.className = 'blog-card';
        card.innerHTML = `
            <img src="${post.image}" alt="${post.title}">
            <div class="blog-content">
                <h3>${post.title}</h3>
                <p>${post.description}</p>
                <div class="blog-date">${post.date}</div>
            </div>
        `;
        blogGrid.appendChild(card);
    });
}

// Отрисовка рейтингов
function renderRatings() {
    const ratingsList = document.querySelector('.ratings-list');
    ratingsList.innerHTML = '';
    
    const sorted = [...menuItems].sort((a, b) => b.rating - a.rating);
    
    sorted.forEach(item => {
        const ratingItem = document.createElement('div');
        ratingItem.className = 'rating-item';
        const stars = '⭐'.repeat(Math.floor(item.rating));
        ratingItem.innerHTML = `
            <div class="rating-name">
                <h4>${item.name}</h4>
                <p>${item.description}</p>
            </div>
            <div class="rating-stars">${stars}</div>
            <div class="rating-count">${item.rating}</div>
        `;
        ratingsList.appendChild(ratingItem);
    });
}

// Уведомление
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #e62e2d;
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        z-index: 999;
        animation: slideInUp 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutDown 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Анимация стилей
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            transform: translateY(100px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutDown {
        from {
            transform: translateY(0);
            opacity: 1;
        }
        to {
            transform: translateY(100px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);