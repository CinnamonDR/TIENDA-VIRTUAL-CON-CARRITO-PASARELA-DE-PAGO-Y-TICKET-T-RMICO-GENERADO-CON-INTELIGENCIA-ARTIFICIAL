const hardwareAPI = [
    { id: 1, name: "NVIDIA RTX 4090", cat: "GPU", price: 1599.99, img: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=400" },
    { id: 2, name: "AMD Ryzen 9 7950X", cat: "CPU", price: 549.00, img: "https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=400" },
    { id: 3, name: "ASUS ROG Swift 360Hz", cat: "Monitor", price: 699.99, img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=400" },
    { id: 4, name: "Keyboard Mechanical G Pro", cat: "Periférico", price: 129.99, img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=400" },
    { id: 5, name: "SSD NVMe 4TB Gen5", cat: "Storage", price: 399.00, img: "https://images.unsplash.com/photo-1544652478-6653e09f18a2?auto=format&fit=crop&q=80&w=400" },
    { id: 6, name: "Water Cooling H150i", cat: "Cooling", price: 189.99, img: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=400" },
    { id: 7, name: "DDR5 RAM 64GB RGB", cat: "RAM", price: 250.00, img: "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&q=80&w=400" },
    { id: 8, name: "Case Lian Li O11 Dynamic", cat: "Case", price: 160.00, img: "https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&q=80&w=400" },
    { id: 9, name: "Power Supply 1200W Platinum", cat: "PSU", price: 299.00, img: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=400" },
    { id: 11, name: "Motherboard Z790 Hero", cat: "Placa Base", price: 599.00, img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=400" },
    { id: 12, name: "Webcam 4K Ultra", cat: "Periférico", price: 199.00, img: "https://m.media-amazon.com/images/I/61p87aenoBL._AC_SL1000__.jpg" },
    { id: 13, name: "Headset Wireless Pro", cat: "Audio", price: 249.00, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400" },
    { id: 14, name: "Stream Deck MK.2", cat: "Accesorio", price: 149.00, img: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&q=80&w=400" },
    { id: 15, name: "Gaming Chair Titan", cat: "Muebles", price: 499.00, img: "https://www.greensoul.online/cdn/shop/files/r1_650x.jpg?v=1756712404" }
];

let cart = [];

function init() {
    const grid = document.getElementById('productos-grid');
    hardwareAPI.forEach(p => {
        grid.innerHTML += `
            <div class="product-card">
                <img src="${p.img}" class="product-img" alt="${p.name}">
                <div class="product-info">
                    <small style="color:var(--accent)">${p.cat}</small>
                    <h3>${p.name}</h3>
                    <p class="price">$${p.price.toFixed(2)}</p>
                    <button class="btn-add" onclick="addToCart(${p.id})">Añadir al Carrito</button>
                </div>
            </div>
        `;
    });
}

function toggleCart() {
    document.getElementById('sidebar-cart').classList.toggle('active');
}

function addToCart(id) {
    const item = hardwareAPI.find(p => p.id === id);
    cart.push(item);
    updateUI();
}

function updateUI() {
    document.getElementById('cart-count').innerText = cart.length;
    const list = document.getElementById('lista-carrito');
    list.innerHTML = "";
    let total = 0;
    cart.forEach(item => {
        list.innerHTML += `<div class="cart-item-row">
            <span>${item.name}</span>
            <b>$${item.price}</b>
        </div>`;
        total += item.price;
    });
    document.getElementById('total-precio').innerText = `$${total.toFixed(2)}`;
}


function abrirCheckout() {
    if(cart.length === 0) return alert("Carrito vacío");
    document.getElementById('modal-pago').style.display = 'flex';
}
function cerrarCheckout() {
    document.getElementById('modal-pago').style.display = 'none';
}

init();