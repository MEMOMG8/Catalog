// Catalog data from products
const catalogData = [
    {
        id: 1,
        brand: "Apple",
        model: "AirPods 4",
        title: "Apple AirPods 4",
        category: "Apple",
        description: "Wireless Earbuds, Bluetooth Headphones, Personalized Spatial Audio, Sweat and Water Resistant, USB-C Charging Case, H2 Chip, Up to 30 Hours of Battery Life, Effortless Setup for iPhone",
        price: "$119.00",
        image: "images/Airpods4.jpg"
    },
    {
        id: 2,
        brand: "Apple",
        model: "MagSafe Charger (2 m)",
        title: "Apple MagSafe Charger (2 m)",
        category: "Apple",
        description: "Wireless Charger with Fast-Charging Capability",
        price: "$48.15",
        image: "images/MagSafeCharger.jpg"
    },
    {
        id: 3,
        brand: "Apple",
        model: "MagSafe Charger (1 m)",
        title: "Apple MagSafe Charger (1 m)",
        category: "Apple",
        description: "Wireless Charger with Fast-Charging Capability",
        price: "$39.00",
        image: "images/MagSafeCharger.jpg"
    },
    {
        id: 4,
        brand: "Apple",
        model: "EarPods with USB-C Plug",
        title: "Apple EarPods with USB-C Plug",
        category: "Apple",
        description: "Wired Ear Buds with Built-in Microphone, USB-C Connector",
        price: "$16.99",
        image: "images/EarpodsC.webp"
    },
    {
        id: 5,
        brand: "Apple",
        model: "EarPods with Lightning Connector",
        title: "Apple EarPods with Lightning Connector",
        category: "Apple",
        description: "Wired Ear Buds with Built-in Microphone, Lightning Connector",
        price: "$15.96",
        image: "images/EarpodsLight.jpg"
    },
    {
        id: 6,
        brand: "Apple",
        model: "EarPods with 3.5mm Plug",
        title: "Apple EarPods with 3.5mm Plug",
        category: "Apple",
        description: "Wired Ear Buds with Built-in Microphone, 3.5mm Connector",
        price: "$15.99",
        image: "images/Earpods.jpg"
    },
    {
        id: 7,
        brand: "Apple",
        model: "USB-C to 3.5mm Headphone Jack Adapter",
        title: "Apple USB-C to 3.5mm Headphone Jack Adapter",
        category: "Apple",
        description: "Adapter for connecting 3.5mm headphones to USB-C devices",
        price: "$9.00",
        image: "images/AdaptadorCaIn.jpg"
    },
    {
        id: 8,
        brand: "Amazon",
        model: "Echo Spot (2nd Gen)",
        title: "Amazon Echo Spot (2nd Gen)",
        category: "Amazon",
        description: "Smart Alarm Clock with Alexa, Compact Design, Great for Bedside Tables",
        price: "$54.99",
        image: "images/AmazonEchoSpot(2nd Gen).jpg"
    },
    {
        id: 9,
        brand: "Bose",
        model: "QuietComfort Headphones",
        title: "Bose QuietComfort Headphones",
        category: "Bose",
        description: "Wireless Noise Cancelling Over-Ear Headphones, Bluetooth Connectivity",
        price: "$199.00",
        image: "images/BoseQuietComfortHeadphones.avif"
    },
    {
        id: 10,
        brand: "Apple",
        model: "iPhone 14 128GB (Unlocked)",
        title: "Apple iPhone 14 128GB (Unlocked)",
        category: "Apple",
        description: "6.1-inch display, A15 Bionic chip, dual 12MP cameras, compatible with all carriers",
        price: "$549.99",
        image: "images/AppleiPhone14128GB(Unlocked).jpeg"
    },
    {
        id: 11,
        brand: "Apple",
        model: "iPhone 15 128GB (Unlocked)",
        title: "Apple iPhone 15 128GB (Unlocked)",
        category: "Apple",
        description: "Dynamic Island, A16 Bionic chip, 48MP camera, USB-C port",
        price: "$629.99",
        image: "images/AppleiPhone15128GB(Unlocked).jpeg"
    },
    {
        id: 12,
        brand: "Apple",
        model: "iPhone 15 256GB (Unlocked)",
        title: "Apple iPhone 15 256GB (Unlocked)",
        category: "Apple",
        description: "Dynamic Island, A16 Bionic chip, 48MP camera, USB-C port",
        price: "$729.99",
        image: "images/AppleiPhone15256GB(Unlocked).jpeg"
    },
    {
        id: 13,
        brand: "Apple",
        model: "iPhone 16e 128GB (Unlocked)",
        title: "Apple iPhone 16e 128GB (Unlocked)",
        category: "Apple",
        description: "Apple Intelligence support, A18 Pro chip, 6.1-inch OLED display",
        price: "$599.99",
        image: "images/AppleiPhone16e128GB(Unlocked).webp"
    },
    {
        id: 14,
        brand: "Apple",
        model: "iPhone 16 128GB (Unlocked)",
        title: "Apple iPhone 16 128GB (Unlocked)",
        category: "Apple",
        description: "Apple Intelligence support, A18 Pro chip, 6.1-inch OLED display",
        price: "$729.99",
        image: "images/AppleiPhone16128GB(Unlocked).jpg"
    },
    {
        id: 15,
        brand: "Amazon",
        model: "Echo Pop",
        title: "Amazon Echo Pop",
        category: "Amazon",
        description: "Our smallest Alexa speaker, Fits in any room, Charcoal",
        price: "$39.99",
        image: "images/AmazonEchoPop.jpg"
    },
    {
        id: 16,
        brand: "Amazon",
        model: "Echo Dot (5th Gen)",
        title: "Amazon Echo Dot (5th Gen)",
        category: "Amazon",
        description: "Vibrant sounding Alexa speaker, Great for bedrooms, dining rooms and offices, Charcoal",
        price: "$49.99",
        image: "images/AmazonEchoDot5th.jpg"
    }
];

// Links data
const linksData = [
    {
        id: 'link-1',
        title: 'Amazon',
        url: 'https://www.amazon.com/',
        description: 'Shop online at Amazon.com',
        image: 'images/Amazonlogo.webp'
    },
    {
        id: 'link-2',
        title: 'Walmart',
        url: 'https://www.walmart.com/',
        description: 'Save Money. Live better.',
        image: 'images/WalmartLogo.png'
    },
    {
        id: 'link-3',
        title: 'Sephora',
        url: 'https://www.sephora.com/',
        description: 'Beauty products, makeup, skincare & more',
        image: 'images/SephoraLogo.png'
    },
    {
        id: 'link-4',
        title: 'Ulta Beauty',
        url: 'https://www.ulta.com/',
        description: 'Beauty, cosmetics, fragrance & skincare',
        image: 'images/UltaLogo.png'
    },
    {
        id: 'link-5',
        title: 'FIGS',
        url: 'https://www.wearfigs.com/',
        description: 'Scrubs and medical apparel for healthcare professionals',
        image: 'images/figsLogo.png'
    },
    {
        id: 'link-6',
        title: 'Cherokee Uniforms',
        url: 'https://www.cherokeeuniforms.com/',
        description: 'Medical scrubs, uniforms, and healthcare apparel',
        image: 'images/CherokeeLogo.webp'
    },
    {
        id: 'link-7',
        title: 'Nike',
        url: 'https://www.nike.com/',
        description: 'Just Do It. Shoes, clothing & gear',
        image: 'images/nikelogo.jpg'
    },
    {
        id: 'link-8',
        title: 'Uniqlo',
        url: 'https://www.uniqlo.com/us/en/',
        description: 'LifeWear clothing for everyone',
        image: 'images/UniqloLogo.png'
    },
    {
        id: 'link-9',
        title: 'Best Buy',
        url: 'https://www.bestbuy.com/home',
        description: 'Electronics, computers, appliances, cell phones, video games & more',
        image: 'images/best buy logo.jpg'
    },
    {
        id: 'link-10',
        title: 'On Running',
        url: 'https://www.on.com/es-us/',
        description: 'Swiss running shoes, apparel & accessories',
        image: 'images/oncloud.webp'
    },
    {
        id: 'link-11',
        title: 'Lacoste',
        url: 'https://www.lacoste.com/us/',
        description: 'French luxury clothing, shoes & accessories',
        image: 'images/Lacoste.png'
    },
    {
        id: 'link-12',
        title: 'Zara',
        url: 'https://www.zara.com/us/es/',
        description: 'Fashion clothing, shoes & accessories for men, women & kids',
        image: 'images/zara.svg'
    }
];

let filteredData = [...catalogData];
let currentFilter = 'links';
let cart = [];
let exchangeRate = null; // USD to PEN exchange rate

// Fetch exchange rate from API
async function fetchExchangeRate() {
    try {
        // Using exchangerate-api.com free endpoint
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
        const data = await response.json();
        exchangeRate = data.rates.PEN;
        localStorage.setItem('exchangeRate', exchangeRate.toString());
        localStorage.setItem('exchangeRateDate', new Date().toISOString());
        
        // Re-render content with new exchange rate (respects current filter)
        applyFilters();
        return exchangeRate;
    } catch (error) {
        console.error('Error fetching exchange rate:', error);
        // Use cached rate or fallback
        const cachedRate = localStorage.getItem('exchangeRate');
        if (cachedRate) {
            exchangeRate = parseFloat(cachedRate);
            applyFilters();
            return exchangeRate;
        }
        // Fallback rate if API fails and no cache
        exchangeRate = 3.75; // Approximate USD to PEN rate
        applyFilters();
        return exchangeRate;
    }
}

// Load exchange rate from cache or fetch new one
function loadExchangeRate() {
    const cachedRate = localStorage.getItem('exchangeRate');
    const cachedDate = localStorage.getItem('exchangeRateDate');
    
    if (cachedRate && cachedDate) {
        const cacheAge = (new Date() - new Date(cachedDate)) / (1000 * 60 * 60); // hours
        if (cacheAge < 24) {
            // Use cached rate if less than 24 hours old
            exchangeRate = parseFloat(cachedRate);
            applyFilters();
        } else {
            // Fetch new rate if cache is old
            fetchExchangeRate();
        }
    } else {
        // No cache, fetch new rate
        fetchExchangeRate();
    }
}

// Convert USD price to PEN
function convertToPEN(usdPrice) {
    if (!exchangeRate) return null;
    const priceValue = parseFloat(usdPrice.replace('$', '').replace(',', ''));
    return (priceValue * exchangeRate).toFixed(2);
}

// Format price in PEN
function formatPENPrice(penPrice) {
    return `S/ ${penPrice}`;
}

// Initialize the catalog
document.addEventListener('DOMContentLoaded', () => {
    // Load cart from localStorage
    cart = JSON.parse(localStorage.getItem('cart')) || [];
    loadExchangeRate();
    setupEventListeners();
    updateCartCount();
    // Render initial content (links by default)
    applyFilters();
});

// Render links
function renderLinks(links) {
    const catalogGrid = document.getElementById('catalogGrid');
    
    if (links.length === 0) {
        catalogGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-light);"><p>No hay enlaces disponibles.</p></div>';
        return;
    }
    
    catalogGrid.innerHTML = links.map(link => {
        const imageContent = link.image 
            ? `<img src="${link.image}" alt="${link.title}" onerror="this.style.display='none'; this.parentElement.innerHTML='🔗';" />`
            : '🔗';
        
        return `
        <div class="catalog-item link-item">
            <div class="item-image">
                ${imageContent}
            </div>
            <div class="item-content">
                <h3 class="item-title">${link.title}</h3>
                <p class="item-description">${link.description || ''}</p>
                <div class="item-footer">
                    <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="link-btn">
                        Visitar Enlace →
                    </a>
                </div>
            </div>
        </div>
        `;
    }).join('');
}

// Render catalog items
function renderCatalog(items) {
    const catalogGrid = document.getElementById('catalogGrid');
    
    if (items.length === 0) {
        catalogGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-light);"><p>No se encontraron productos que coincidan con tu búsqueda.</p></div>';
        return;
    }

    catalogGrid.innerHTML = items.map(item => {
        // Check if image is a file path/URL (contains .jpg, .png, .jpeg, .gif, .webp, .avif, or starts with http)
        const isImageFile = item.image && (
            item.image.includes('.jpg') || 
            item.image.includes('.jpeg') || 
            item.image.includes('.png') || 
            item.image.includes('.gif') || 
            item.image.includes('.webp') ||
            item.image.includes('.avif') ||
            item.image.startsWith('http') ||
            item.image.startsWith('images/')
        );
        
        const imageContent = isImageFile 
            ? `<img src="${item.image}" alt="${item.title}" onerror="this.style.display='none'; this.parentElement.innerHTML='📦';" />`
            : item.image || '📦';
        
        return `
        <div class="catalog-item" data-category="${item.category}" data-id="${item.id}">
            <div class="item-image">
                ${imageContent}
            </div>
            <div class="item-content">
                <h3 class="item-title">${item.title}</h3>
                <div class="item-category">${getCategoryName(item.category)}</div>
                <p class="item-description">${item.description}</p>
            </div>
        </div>
        `;
    }).join('');
    
    // Add click handlers to catalog items (only for product items, not link items)
    const catalogItems = document.querySelectorAll('.catalog-item:not(.link-item)');
    catalogItems.forEach(item => {
        const itemId = parseInt(item.dataset.id);
        item.addEventListener('click', (e) => {
            // Don't open modal if clicking on add to cart button
            if (!e.target.classList.contains('add-to-cart-btn') && !e.target.closest('.add-to-cart-btn')) {
                showModal(itemId);
            }
        });
    });
}

// Get category display name
function getCategoryName(category) {
    return category;
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            applyFilters();
        });
    });

    // Search input
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.querySelector('.search-btn');
    
    searchInput.addEventListener('input', applyFilters);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            applyFilters();
        }
    });
    searchBtn.addEventListener('click', applyFilters);

    // Add to cart buttons (both in catalog and modal)
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart-btn') || e.target.classList.contains('modal-add-to-cart-btn')) {
            e.stopPropagation(); // Prevent triggering item click
            const productId = parseInt(e.target.dataset.id);
            addToCart(productId, e.target);
        }
    });
    
    // Modal close button
    const modalClose = document.getElementById('modalClose');
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    // Close modal when clicking outside
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }
    
    // Close modal with ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });

    // Cart button
    const cartBtn = document.getElementById('cartBtn');
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            window.location.href = 'pago.html';
        });
    }
}

// Add product to cart
function addToCart(productId, buttonElement = null) {
    const product = catalogData.find(item => item.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Show feedback on the button that was clicked
    const btn = buttonElement || document.querySelector(`.add-to-cart-btn[data-id="${productId}"], .modal-add-to-cart-btn[data-id="${productId}"]`);
    if (btn) {
        const originalText = btn.textContent;
        btn.textContent = '✓ Agregado';
        btn.style.backgroundColor = '#10b981';
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.backgroundColor = '';
        }, 1500);
    }
}

// Update cart count
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// Apply filters and search
function applyFilters() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    // If links filter is active, render links instead
    if (currentFilter === 'links') {
        const filteredLinks = linksData.filter(link => {
            const matchesSearch = searchTerm === '' || 
                link.title.toLowerCase().includes(searchTerm) ||
                link.description.toLowerCase().includes(searchTerm) ||
                link.url.toLowerCase().includes(searchTerm);
            return matchesSearch;
        });
        renderLinks(filteredLinks);
        return;
    }
    
    filteredData = catalogData.filter(item => {
        const matchesFilter = currentFilter === 'all' || item.category === currentFilter;
        const matchesSearch = searchTerm === '' || 
            item.title.toLowerCase().includes(searchTerm) ||
            item.brand.toLowerCase().includes(searchTerm) ||
            item.model.toLowerCase().includes(searchTerm) ||
            item.description.toLowerCase().includes(searchTerm);
        
        return matchesFilter && matchesSearch;
    });
    
    renderCatalog(filteredData);
}

// Show product modal
function showModal(productId) {
    const product = catalogData.find(item => item.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    
    // Check if image is a file path/URL
    const isImageFile = product.image && (
        product.image.includes('.jpg') || 
        product.image.includes('.jpeg') || 
        product.image.includes('.png') || 
        product.image.includes('.gif') || 
        product.image.includes('.webp') ||
        product.image.includes('.avif') ||
        product.image.startsWith('http') ||
        product.image.startsWith('images/')
    );
    
    const imageContent = isImageFile 
        ? `<img src="${product.image}" alt="${product.title}" class="modal-product-image" onerror="this.style.display='none';" />`
        : `<div class="modal-product-image" style="display: flex; align-items: center; justify-content: center; font-size: 5rem; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white;">${product.image || '📦'}</div>`;
    
    modalBody.innerHTML = `
        ${imageContent}
        <h2 class="modal-product-title">${product.title}</h2>
        <div class="modal-product-category">${getCategoryName(product.category)}</div>
        <p class="modal-product-description">${product.description}</p>
    `;
    
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

// Close product modal
function closeModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('show');
    document.body.style.overflow = ''; // Restore scrolling
}

