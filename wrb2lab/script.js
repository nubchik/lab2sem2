const newsData = [
    { id: 1, title: "Графік роботи на свята", text: "Зверніть увагу, наш магазин не працюватиме 1 січня у зв'язку зі святами. Всі онлайн-замовлення будуть оброблені 2 січня.", status: "normal", date: "2023-12-25" },
    { id: 2, title: "Нова поставка ноутбуків", text: "Очікуємо масштабну поставку ігрових та офісних ноутбуків від провідних брендів. Слідкуйте за оновленнями каталогу!", status: "important", date: "2024-12-26" },
    { id: 3, title: "ГЛОБАЛЬНИЙ РОЗПРОДАЖ!", text: "Увага! Стартує сезонний розпродаж. Знижки до -70% на всі смартфони та аксесуари. Кількість товару обмежена!", status: "very-important", date: "2025-12-28" }
];

const productsData = [
    { id: 1, name: "Ноутбук ASUS ROG", price: 45000, type: "laptop", img: "img/rog-strix-g-16.png", desc: "Потужний ігровий ноутбук..." },
    { id: 2, name: "Смартфон iPhone 15", price: 40000, type: "phone", img: "img/iphone-15-pro.avif", desc: "Новий флагман від Apple..." },
    { id: 3, name: "Ноутбук Lenovo IdeaPad", price: 15000, type: "laptop", img: "img/lenovo.avif", desc: "Чудовий вибір..." },
    { id: 4, name: "Смартфон Samsung S23", price: 35000, type: "phone", img: "img/s23.webp", desc: "Топовий Android..." },
    { id: 5, name: "Навушники Sony WH-1000", price: 12000, type: "accessories", img: "img/sony.webp", desc: "Бездротові навушники..." },
    { id: 7, name: "Смартфон Google Pixel 8", price: 32000, type: "phone", img: "img/pixel.webp", desc: "Найкраща камера на ринку." },
    { id: 8, name: "Миша Logitech MX Master 3", price: 4500, type: "accessories1", img: "img/mx-master-2s.png", desc: "Професійна ергономічна миша." }
];

const newsList = document.getElementById('newsList');
const newsDisplay = document.getElementById('newsDisplay');
const productsGrid = document.getElementById('productsGrid');
const categoryFilter = document.getElementById('categoryFilter');
const sortSelect = document.getElementById('sortSelect');
const loadMoreBtn = document.getElementById('loadMoreBtn');

newsData.forEach(item => {
    let li = document.createElement('li');
    li.innerHTML = `<strong>${item.date}</strong> <br> ${item.title}`;
    li.className = `status-${item.status}`;
    li.onclick = () => {
        newsDisplay.innerHTML = `<h3 style="margin-top:0; color:#1e3c72;">${item.title}</h3>
                                 <p><span style="background:#e9ecef; padding:4px 8px; border-radius:4px; font-size:0.8rem;">${item.date}</span></p>
                                 <p style="line-height:1.6;">${item.text}</p>`;
    };
    newsList.appendChild(li);
});

let currentFilteredProducts = [];
let itemsToShow = 3; 
const batchSize = 3;

function renderProducts() {
    productsGrid.innerHTML = '';
    const productsToRender = currentFilteredProducts.slice(0, itemsToShow);
    
    productsToRender.forEach(prod => {
        let card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div>
                <img src="${prod.img}" alt="${prod.name}">
                <h3>${prod.name}</h3>
                <div class="price">${prod.price.toLocaleString()} ₴</div>
            </div>
            <div>
                <button onclick="toggleDesc(this)" style="width:100%;">Детальніше</button>
                <div class="desc">${prod.desc}</div>
            </div>
        `;
        productsGrid.appendChild(card);
    });

    if (loadMoreBtn) {
        if (itemsToShow < currentFilteredProducts.length) {
            loadMoreBtn.style.display = 'inline-block';
        } else {
            loadMoreBtn.style.display = 'none';
        }
    }
}

function toggleDesc(btn) {
    const descDiv = btn.nextElementSibling;
    const isVisible = descDiv.style.display === 'block';
    descDiv.style.display = isVisible ? 'none' : 'block';
    btn.textContent = isVisible ? 'Детальніше' : 'Сховати опис';
    btn.style.background = isVisible ? '#ff6b6b' : '#868e96';
}

function updateProducts() {
    currentFilteredProducts = productsData.slice();
    
    const cat = categoryFilter.value;
    if (cat !== 'all') {
        currentFilteredProducts = currentFilteredProducts.filter(p => p.type === cat);
    }

    const sortBy = sortSelect.value;
    currentFilteredProducts.sort((a, b) => {
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        if (sortBy === 'priceAsc') return a.price - b.price;
        if (sortBy === 'priceDesc') return b.price - a.price;
    });

    itemsToShow = batchSize; 
    renderProducts();
}

if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
        itemsToShow += batchSize;
        renderProducts();
    });
}

categoryFilter.addEventListener('change', updateProducts);
sortSelect.addEventListener('change', updateProducts);

updateProducts();

function toggleCart() {
    const panel = document.getElementById('cartPanel');
    panel.style.display = panel.style.display === 'block' ? 'none' : 'block';
}

window.addEventListener('load', () => {
    if (!localStorage.getItem('subscribed')) {
        setTimeout(() => {
            document.getElementById('subBanner').style.display = 'block';
        }, 2000);
    }
});

function handleSubscription(accepted) {
    document.getElementById('subBanner').style.display = 'none';
    if (accepted) {
        localStorage.setItem('subscribed', 'true');
    }
}

let adShown = false;
window.addEventListener('scroll', () => {
    if (window.scrollY > 400 && !adShown) {
        adShown = true;
        const modal = document.getElementById('adModal');
        const btn = document.getElementById('closeAdBtn');
        const timerSpan = document.getElementById('adTimer');
        modal.style.display = 'flex';
        
        let timeLeft = 5;
        const interval = setInterval(() => {
            timeLeft--;
            timerSpan.textContent = timeLeft;
            if (timeLeft <= 0) {
                clearInterval(interval);
                btn.disabled = false;
                btn.textContent = "Зрозуміло";
            }
        }, 1000);

        btn.onclick = () => { modal.style.display = 'none'; };
    }
});

const scrollTopBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
    const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
    if (window.scrollY > scrollTotal * 0.66) {
        scrollTopBtn.style.display = 'flex';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});