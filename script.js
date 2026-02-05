// script.js pour Molley-boutique

// Données des produits avec images locales
const products = [
    { id: 1, name: 'Maillot Tchad Homme', price: 19.999, image: 'img/images.jpg', description: 'Maillot officiel domicile du Tchad avec drapeau national brodé.' },
    { id: 2, name: 'Maillot Tchad Away', price: 19.999, image: 'img/images (1).jpg', description: 'Maillot officiel extérieur du Tchad, couleur rouge éclatante.' },
    { id: 3, name: 'Maillot Cameroun Blanc', price: 19.999, image: 'img/Offizielles-Kamerun-FECAFOOT-White-PRO-Jersey.avif', description: 'Maillot blanc du Cameroun avec bandes vertes et rouges officiel.' },
    { id: 4, name: 'Maillot Tchad Bleu', price: 9.999, image: 'img/images (2).jpg', description: 'Maillot officiel du Tchad, couleur bleu royal avec logo national.' },
    { id: 5, name: 'Maillot Cameroun Vert', price: 9.999, image: 'img/images (3).jpg', description: 'Maillot officiel domicile du Cameroun, couleur verte avec drapeau.' },
    { id: 6, name: 'Hoodie Cameroun Premium', price: 9.999, image: 'img/images (4).jpg', description: 'Hoodie premium noir avec motifs dorés des couleurs du Cameroun.' },
    { id: 7, name: 'Short Cameroun', price: 9.999, image: 'img/images (5).jpg', description: 'Short officiel du Cameroun pour le football, coupe professionnelle.' },
    { id: 8, name: 'Short Football', price: 14.999, image: 'img/images (6).jpg', description: 'Short de football de qualité premium avec design Cameroun.' },
    { id: 9, name: 'Ensemble Sportif Cameroun', price: 9.999, image: 'img/images (7).jpg', description: 'Ensemble complet : maillot, short et accessoires assortis.' },
    { id: 10, name: 'Ensemble Noir Premium', price: 9.999, image: 'img/images (8).jpg', description: 'Ensemble complet noir pour l\'entraînement et le sport.' },
    { id: 11, name: 'Maillot Manches Courtes', price: 9.999, image: 'img/images (9).jpg', description: 'Maillot manches courtes confortable pour tous les sports.' },
    { id: 12, name: 'Sweatshirt Cameroun', price: 9.999, image: 'img/images (10).jpg', description: 'Sweatshirt gris confortable avec design Cameroun moderne.' },
    { id: 13, name: 'Chaussures Femme Luxe', price: 14.999, image: 'img/images (11).jpg', description: 'Chaussures de luxe pour femme, design premium et élégant.' },
    { id: 14, name: 'Tenue Collection Spéciale', price: 14.999, image: 'img/images (12).jpg', description: 'Pièce spéciale édition limitée avec design exclusif.' },
    { id: 15, name: 'Ensemble Complet Premium', price: 9.999, image: 'img/bcd6b053f39a7428e6157dc0574980132111a7a5_637a87ceaeb2b.webp', description: 'Ensemble complet premium : maillot, short et accessoires assortis.' },
    { id: 16, name: 'Sandales Femme Luxe', price: 14.999, image: 'img/sandales-talon-rouge.jpg', description: 'Sandales élégantes et confortables pour femme avec talon.' },
    { id: 17, name: 'Polo Cameroun Premium', price: 9.999, image: 'img/61bXE44xKoL._AC_SX425_.jpg', description: 'Polo premium Cameroun, coupe ajustée et confortable.' },
    { id: 18, name: 'Chaussures Homme Premium', price: 24.999, image: 'img/dsc05244_carre_1000x1000.webp', description: 'Chaussures de luxe pour homme, design confortable et moderne.' },
    { id: 19, name: 'Chaussures Homme Édition Or', price: 24.299, image: 'img/ecdf327eadc1f2f8a23f0b439b04a5f6d5219062-1718147523.jpg', description: 'Chaussures homme meilleure édition spéciale avec finitions dorées.' }
];

// Fonction pour obtenir le panier depuis localStorage
function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

// Fonction pour sauvegarder le panier
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Fonction pour ajouter au panier
function addToCart(productId, quantity = 1) {
    const cart = getCart();
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const existingItem = cart.find(item => item.id === productId);
    const qty = parseInt(quantity) || 1;
    if (existingItem) {
        existingItem.quantity += qty;
    } else {
        cart.push({ ...product, quantity: qty });
    }
    saveCart(cart);
    updateCartCount();
    // petit feedback non bloquant
    const prev = document.activeElement;
    alert('Produit ajouté au panier !');
    if (prev && prev.focus) prev.focus();
}

// Fonction pour mettre à jour le nombre d'articles dans le panier
function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    // Mettre à jour le badge du panier si présent
    const cartBadge = document.getElementById('cart-count');
    if (cartBadge) {
        cartBadge.textContent = totalItems;
    }
}

// Fonction pour afficher les produits en vedette
function displayFeaturedProducts() {
    const container = document.getElementById('featured-products');
    if (!container) return;
    const featured = products.slice(0, 3);
    container.innerHTML = featured.map(product => `
        <div class="col-md-4 mb-4">
            <div class="card product-card">
                <img src="${product.image}" class="card-img-top product-img" alt="${product.name}">
                <div class="card-body">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text">${product.price} FCFA</p>
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">Ajouter au Panier</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Fonction pour rendre une grille de produits à partir d'un tableau donné
function renderProductGrid(items) {
    const container = document.getElementById('product-list');
    if (!container) return;
    container.innerHTML = items.map(product => `
        <div class="col-md-4 mb-4">
            <div class="card product-card">
                <img src="${product.image}" class="card-img-top product-img" alt="${product.name}">
                <div class="card-body">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text">${product.description}</p>
                    <p class="card-text"><strong>${product.price} FCFA</strong></p>
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">Ajouter au Panier</button>
                    <a href="product-detail.html?id=${product.id}" class="btn btn-outline-secondary ms-2">Voir Détails</a>
                </div>
            </div>
        </div>
    `).join('');
}

function displayAllProducts() {
    renderProductGrid(products);
}

// Recherche et tri
function filterAndRenderProducts() {
    const searchEl = document.getElementById('product-search');
    const sortEl = document.getElementById('product-sort');
    let filtered = products.slice();
    if (searchEl) {
        const q = searchEl.value.trim().toLowerCase();
        if (q) {
            filtered = filtered.filter(p => (p.name + ' ' + p.description).toLowerCase().includes(q));
        }
    }
    if (sortEl) {
        const val = sortEl.value;
        if (val === 'price-asc') filtered.sort((a,b)=>a.price-b.price);
        else if (val === 'price-desc') filtered.sort((a,b)=>b.price-a.price);
        else if (val === 'name-asc') filtered.sort((a,b)=>a.name.localeCompare(b.name));
        else if (val === 'name-desc') filtered.sort((a,b)=>b.name.localeCompare(a.name));
    }
    renderProductGrid(filtered);
}

// Fonction pour afficher les détails d'un produit
function displayProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const container = document.getElementById('product-detail');
    container.innerHTML = `
        <div class="col-md-6">
            <img src="${product.image}" class="img-fluid" alt="${product.name}">
        </div>
        <div class="col-md-6">
            <h1>${product.name}</h1>
            <p>${product.description}</p>
            <h3>${product.price} FCFA</h3>
            <div class="d-flex align-items-center mb-3">
                <input id="detail-quantity" type="number" min="1" value="1" class="form-control me-2" style="width:90px;">
                <button class="btn btn-primary btn-lg" id="detail-add-btn">Ajouter au Panier</button>
            </div>
            <script>document.getElementById('detail-add-btn')?.addEventListener('click', function(){ const q = document.getElementById('detail-quantity').value; addToCart(${product.id}, q); });</script>
        </div>
    `;
}

// Fonction pour afficher le panier
function displayCart() {
    const cart = getCart();
    const container = document.getElementById('cart-items');
    if (!container) return;
    if (cart.length === 0) {
        container.innerHTML = '<p>Votre panier est vide.</p>';
        document.getElementById('checkout-btn').style.display = 'none';
        return;
    }
    container.innerHTML = cart.map(item => `
        <div class="cart-item d-flex justify-content-between align-items-center">
            <div class="d-flex align-items-center">
                <img src="${item.image}" alt="${item.name}" class="me-3">
                <div>
                    <h5>${item.name}</h5>
                    <p>${item.price} FCFA x ${item.quantity}</p>
                </div>
            </div>
            <div>
                <input type="number" class="form-control quantity-input" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, this.value)">
                <button class="btn btn-danger btn-sm mt-2" onclick="removeFromCart(${item.id})">Supprimer</button>
            </div>
        </div>
    `).join('');
    updateCartTotal();
}

// Fonction pour mettre à jour la quantité
function updateQuantity(productId, quantity) {
    const cart = getCart();
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = parseInt(quantity);
        saveCart(cart);
        displayCart();
        updateCartCount();
    }
}

// Fonction pour supprimer du panier
function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    displayCart();
    updateCartCount();
}

// Fonction pour calculer et afficher le total
function updateCartTotal() {
    const cart = getCart();
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const totalElement = document.getElementById('cart-total');
    if (totalElement) {
        totalElement.textContent = `Total: ${total.toFixed(2)} FCFA`;
    }
}

// Gestion du formulaire de paiement
function handleCheckout(event) {
    event.preventDefault();
    alert('Commande confirmée ! Merci pour votre achat.');
    localStorage.removeItem('cart');
    window.location.href = 'index.html';
}

// Gestion du formulaire de contact
function handleContact(event) {
    event.preventDefault();
    alert('Message envoyé ! Nous vous répondrons bientôt.');
    document.getElementById('contact-form').reset();
}

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    if (document.getElementById('featured-products')) {
        displayFeaturedProducts();
    }
    if (document.getElementById('product-list')) {
        displayAllProducts();
    }
    if (document.getElementById('product-detail')) {
        displayProductDetail();
    }
    if (document.getElementById('cart-items')) {
        displayCart();
    }
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckout);
    }
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContact);
    }
});