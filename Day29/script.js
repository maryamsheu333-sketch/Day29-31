/* 1. CONFIGURATION & DATA */
const API_KEY = 'fepgOenP0C0Qch4EikkLtq5RPulNNAuzzEcrg54HSWM';

const countries = [
    { name: "United States", code: "USA", currency: "$", rate: 1, flag: "🇺🇸" },
    { name: "United Kingdom", code: "GBP", currency: "£", rate: 0.79, flag: "🇬🇧" },
    { name: "France", code: "EUR", currency: "€", rate: 0.92, flag: "🇫🇷" },
    { name: "Malaysia", code: "MYR", currency: "RM", rate: 4.70, flag: "🇲🇾" },
    { name: "Nigeria", code: "NGN", currency: "₦", rate: 1550, flag: "🇳🇬" },
    { name: "United Arab Emirates", code: "AED", currency: "د.إ", rate: 3.67, flag: "🇦🇪" },
    { name: "Japan", code: "JPY", currency: "¥", rate: 150, flag: "🇯🇵" },
    { name: "Canada", code: "CAD", currency: "CA$", rate: 1.35, flag: "🇨🇦" },
    { name: "Germany", code: "EUR", currency: "€", rate: 0.92, flag: "🇩🇪" },
    { name: "South Africa", code: "ZAR", currency: "R", rate: 18.50, flag: "🇿🇦" },
    { name: "Australia", code: "AUD", currency: "A$", rate: 1.52, flag: "🇦🇺" },
    { name: "Italy", code: "EUR", currency: "€", rate: 0.92, flag: "🇮🇹" },
    { name: "Switzerland", code: "CHF", currency: "Fr", rate: 0.88, flag: "🇨🇭" },
    { name: "Singapore", code: "SGD", currency: "S$", rate: 1.34, flag: "🇸🇬" },
    { name: "South Korea", code: "KRW", currency: "₩", rate: 1350, flag: "🇰🇷" },
    { name: "Brazil", code: "BRL", currency: "R$", rate: 5.10, flag: "🇧🇷" },
    { name: "India", code: "INR", currency: "₹", rate: 83.40, flag: "🇮🇳" },
    { name: "Saudi Arabia", code: "SAR", currency: "SR", rate: 3.75, flag: "🇸🇦" },
    { name: "Mexico", code: "MXN", currency: "$", rate: 17.00, flag: "🇲🇽" },
    { name: "China", code: "CNY", currency: "¥", rate: 7.23, flag: "🇨🇳" },
    { name: "Spain", code: "EUR", currency: "€", rate: 0.92, flag: "🇪🇸" },
    { name: "Turkey", code: "TRY", currency: "₺", rate: 32.20, flag: "🇹🇷" },
    { name: "Qatar", code: "QAR", currency: "QR", rate: 3.64, flag: "🇶🇦" },
    { name: "Kuwait", code: "KWD", currency: "KD", rate: 0.31, flag: "🇰🇼" },
    { name: "Hong Kong", code: "HKD", currency: "HK$", rate: 7.80, flag: "🇭🇰" }
];

const pageThemes = {
    'home': 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=2000',
    'shop': 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=2000',
    'atelier': 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=2000',
    'checkout': 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=2000'
};

const vibes = ["Midnight", "Eternal", "Velvet", "Opaque", "Imperial", "Lunar"];
const notes = ["Oud", "Saffron", "Rose Noir", "Bergamot", "Cedar"];

/* 2. APP STATE*/
let products = [];
let cart = [];
let page = 1;
let currentSearch = 'luxury perfume bottle';
let isFetching = false;
let selectedCurrency = countries[0]; 

/* 3. CORE SHOP LOGIC (API & RENDERING)*/
function createPerfume(photo) {
    const name = `${vibes[Math.floor(Math.random() * vibes.length)]} ${notes[Math.floor(Math.random() * notes.length)]}`;
    const price = Math.floor(Math.random() * 250) + 180;
    return { id: photo.id, name: name, price: price, image: photo.urls.regular };
}

async function fetchProducts() {
    if (isFetching) return;
    isFetching = true;
    try {
        const res = await fetch(`https://api.unsplash.com/search/photos?query=${currentSearch}&client_id=${API_KEY}&per_page=12&page=${page}`);
        const data = await res.json();
        if (data.results) {
            const newItems = data.results.map(photo => createPerfume(photo));
            products = [...products, ...newItems];
            renderProducts(newItems);
            page++;
        }
    } catch (err) { 
        console.error("API Error:", err); 
    } finally {
        isFetching = false;
    }
}

function renderProducts(items) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    items.forEach(p => {
        const localPrice = (p.price * selectedCurrency.rate).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 });
        const card = `
            <div class="group cursor-pointer animate-fade" onclick="addToCart('${p.id}')">
                <div class="aspect-[3/4] overflow-hidden bg-zinc-900 mb-6">
                    <img src="${p.image}" class="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 transition duration-1000 group-hover:scale-105">
                </div>
                <h3 class="serif italic text-2xl text-white mb-2">${p.name}</h3>
                <p class="gold-text text-[10px] tracking-[0.2em] uppercase">${selectedCurrency.currency}${localPrice} — Reserve</p>
            </div>
        `;
        grid.insertAdjacentHTML('beforeend', card);
    });
}

/* 4. NAVIGATION & UI UI FUNCTIONS */
function navigateTo(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const targetPage = document.getElementById(id);
    if (targetPage) targetPage.classList.add('active');

    const bgImage = document.getElementById('bg-image');
    if (bgImage) {
        bgImage.style.opacity = '0';
        setTimeout(() => {
            if (pageThemes[id]) bgImage.src = pageThemes[id];
            bgImage.style.opacity = '0.4'; 
            bgImage.style.filter = 'brightness(1)';
        }, 300);
    }
    closeMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMenu() {
    const menu = document.getElementById('side-menu');
    const isOpening = menu.classList.toggle('translate-x-full');
    document.body.style.overflow = isOpening ? 'auto' : 'hidden';
}

function toggleMenu() {
    const menu = document.getElementById('side-menu');
    
    // Toggle the slide animation
    menu.classList.toggle('translate-x-full');
    
    // Check if menu is now open or closed
    const isOpen = !menu.classList.contains('translate-x-full');
    
    if (isOpen) {
        // Disable scrolling on the main page so user stays in the menu
        document.body.style.overflow = 'hidden';
        // Ensure menu is interactive
        menu.style.pointerEvents = 'auto'; 
    } else {
        // Re-enable scrolling
        document.body.style.overflow = 'auto';
    }
}

/* 5. CART & CHECKOUT LOGIC */
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (product) {
        cart.push(product);
        document.getElementById('cart-count').innerText = cart.length;
    }
}

function openCheckout() {
    if (cart.length === 0) return alert("Your selection is currently empty.");
    const container = document.getElementById('checkout-items');
    const totalElem = document.getElementById('checkout-total');
    let totalUSD = 0;

    container.innerHTML = cart.map(item => {
        totalUSD += item.price;
        const localPrice = (item.price * selectedCurrency.rate).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 });
        return `
            <div class="flex gap-4 items-center border-b border-white/5 pb-4">
                <img src="${item.image}" class="w-16 h-20 object-cover border border-white/10">
                <div class="flex-grow">
                    <p class="text-white serif italic text-lg">${item.name}</p>
                    <p class="text-[10px] gold-text tracking-widest">${selectedCurrency.currency}${localPrice}</p>
                </div>
            </div>`;
    }).join('');

    const finalTotal = (totalUSD * selectedCurrency.rate).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 });
    totalElem.innerText = `${selectedCurrency.currency}${finalTotal}`;
    navigateTo('checkout');
}

function searchCountry(query) {
    const resultsDiv = document.getElementById('country-results');
    if (!query) return resultsDiv.classList.add('hidden');
    const filtered = countries.filter(c => c.name.toLowerCase().includes(query.toLowerCase()));
    if (filtered.length > 0) {
        resultsDiv.innerHTML = filtered.map(c => `
            <div onclick="selectCountry('${c.name}')" class="p-3 hover:bg-white/5 cursor-pointer text-[10px] tracking-widest border-b border-white/5 flex items-center gap-3">
                <span>${c.flag}</span><span class="text-white">${c.name.toUpperCase()}</span>
            </div>`).join('');
        resultsDiv.classList.remove('hidden');
    } else {
        resultsDiv.classList.add('hidden');
    }
}

function selectCountry(countryName) {
    selectedCurrency = countries.find(c => c.name === countryName);
    document.getElementById('current-flag').innerText = selectedCurrency.flag;
    document.getElementById('selected-country').innerText = `Shipping to: ${selectedCurrency.name}`;
    document.getElementById('country-results').classList.add('hidden');
    openCheckout(); // Refresh total
}

/* 6. EVENT LISTENERS*/
window.addEventListener('scroll', () => {
    // Infinite Scroll
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 1000) fetchProducts();
    // Back to Top Visibility
    const scrollBtn = document.querySelector('button[onclick*="top: 0"]');
    if (scrollBtn) scrollBtn.style.opacity = window.scrollY > 1000 ? "1" : "0.4";
});

function handleSearch(e) {
    if (e.key === 'Enter') {
        const query = e.target.value.trim();
        if (query) {
            currentSearch = `perfume ${query}`;
            page = 1;
            products = [];
            document.getElementById('product-grid').innerHTML = '<p class="col-span-full text-center py-20 serif italic opacity-50">Seeking scents...</p>';
            fetchProducts();
        }
    }
}

const paymentForm = document.getElementById('payment-form');
if (paymentForm) {
    paymentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        document.getElementById('payment-status').classList.remove('hidden');
        setTimeout(() => {
            document.getElementById('status-content').innerHTML = `
                <h2 class="text-4xl serif italic text-white mb-4">Order Received.</h2>
                <button onclick="location.reload()" class="gold-text text-[10px] tracking-widest uppercase border border-[#a48a56] px-10 py-4 mt-6">Return Home</button>`;
        }, 3000);
    });
}

window.onload = fetchProducts;