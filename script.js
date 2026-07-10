// 1. Единая база данных товаров
const products = [
    { title: "Блок питания", badge: "PSU", tag: "Расчёт мощности", description: "Мощность и надёжность", img: "image/image 35.png" },
    { title: "Материнская плата", badge: "MB", tag: "Нужный сокет", description: "Чипсет + сокет", img: "image/image 23.png" },
    { title: "Видеокарта", badge: "GPU", tag: "Игровая", description: "Мощное решение", img: "image/image 15.png" },
    { title: "Оперативная память", badge: "RAM", tag: "Профили XMP", description: "Объём и частоты", img: "image/image 19.png" },
    { title: "Накопитель", badge: "SSD/HDD", tag: "NVMe", description: "Скорость загрузки", img: "image/image 31.png" },
    { title: "Процессор", badge: "CPU", tag: "Intel/AMD", description: "Сердце ПК", img: "image/image 27.png" }
];

// 2. Функция отрисовки каталога
function renderCatalog(dataToRender) {
    const grid = document.getElementById('catalogGrid');
    if (!grid) return;

    grid.innerHTML = dataToRender.map(item => `
        <div class="product-card">
            <img src="${item.img || 'placeholder.png'}" alt="${item.title}">
            <span>${item.title}</span>
            <button onclick="addToCart('${item.title}')">Добавить +</button>
        </div>
    `).join('');
}

// 3. Логика корзины
function addToCart(title) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let productIndex = cart.findIndex(p => p.title === title);

    if (productIndex > -1) {
        cart[productIndex].quantity += 1;
    } else {
        cart.push({ title, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(title + " добавлен в корзину!");

}

function renderBasket() {
    const list = document.getElementById('basketList');
    if (!list) return;

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    list.innerHTML = cart.map((item, index) => `
        <div class="basket-item" class="product-card">
            <span>${item.title}</span>
            <div class="aaaa">
            <button onclick="changeQty(${index}, -1)">-</button>
            <span>${item.quantity}</span>
            <button onclick="changeQty(${index}, 1)">+</button>
            </div>
            <button onclick="removeItem(${index})">Удалить</button>
        </div>
    `).join('');
}

function changeQty(index, delta) {
    let cart = JSON.parse(localStorage.getItem('cart'));
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderBasket();
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem('cart'));
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderBasket();
}

function checkout() {
    alert("Заказ успешно оформлен!");
    localStorage.removeItem('cart');
    renderBasket();
}

// 4. Инициализация (DOMContentLoaded)
document.addEventListener('DOMContentLoaded', () => {
    // Рендер каталога и корзины
    renderCatalog(products);
    renderBasket();

    // Поиск
    const searchInput = document.getElementById('searchInput');
    searchInput?.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = products.filter(item => 
            item.title.toLowerCase().includes(term) || 
            (item.badge && item.badge.toLowerCase().includes(term))
        );
        renderCatalog(filtered);
    });

    // Навигация
    document.querySelector('.center-circle')?.addEventListener('click', () => {
        window.location.href = 'index.html';
    });

    // Авторизация (UI обновление)
    if (localStorage.getItem('username')) {
        document.getElementById('openLoginBtn').title = 'Вы вошли в систему';
    }

    // Модальное окно входа
    const openLoginBtn = document.getElementById('openLoginBtn');
    const loginModal = document.getElementById('loginModal');
    const closeLoginBtn = document.getElementById('closeLoginBtn');
    const submitLogin = document.getElementById('submitLogin');
    const loginUser = document.getElementById('loginUser');

    openLoginBtn?.addEventListener('click', (e) => {
        if (localStorage.getItem('username')) {
            e.preventDefault();
            if (confirm('Выйти из аккаунта?')) {
                localStorage.removeItem('username');
                location.reload();
            }
        } else {
            e.preventDefault();
            loginModal.classList.add('active');
        }
    });

    closeLoginBtn?.addEventListener('click', () => loginModal.classList.remove('active'));
    
    loginModal?.addEventListener('click', (e) => { 
        if (e.target === loginModal) loginModal.classList.remove('active'); 
    });

    submitLogin?.addEventListener('click', () => {
        const username = loginUser.value;
        if (username.length > 0) {
            localStorage.setItem('username', username);
            alert('Добро пожаловать!');
            location.reload();
        } else {
            alert('Введите логин!');
        }
    });
});