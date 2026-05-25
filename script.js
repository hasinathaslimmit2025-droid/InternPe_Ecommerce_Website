const products = [
{
    id:1,
    name:'Smart Watch',
    category:'electronics',
    price:2999,
    image:'https://images.unsplash.com/photo-1523275335684-37898b6baf30'
},
{
    id:2,
    name:'Laptop',
    category:'electronics',
    price:55000,
    image:'https://images.unsplash.com/photo-1496181133206-80ce9b88a853'
},
{
    id:3,
    name:'Men T-Shirt',
    category:'fashion',
    price:599,
    image:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab'
},
{
    id:4,
    name:'Women Dress',
    category:'fashion',
    price:1299,
    image:'https://images.unsplash.com/photo-1496747611176-843222e1e57c'
},
{
    id:5,
    name:'Running Shoes',
    category:'shoes',
    price:2999,
    image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff'
}
];

const container = document.getElementById('product-container');

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function displayProducts(productList){

    container.innerHTML='';

    productList.forEach(product=>{

        container.innerHTML += `
        <div class="product-card">
            <img src="${product.image}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>

            <button onclick="addToCart(${product.id})">
            Add To Cart
            </button>
        </div>
        `;
    });
}

function addToCart(id){

    cart.push(id);

    localStorage.setItem('cart',JSON.stringify(cart));

    document.getElementById('cart-count').innerText = cart.length;

    alert('Product Added To Cart');
}

function filterProducts(category){

    if(category==='all'){
        displayProducts(products);
    }else{

        let filtered = products.filter(product =>
            product.category===category
        );

        displayProducts(filtered);
    }
}

function toggleDarkMode(){
    document.body.classList.toggle('dark-mode');
}

function goToCheckout(){
    window.location.href='checkout.html';
}

const search = document.getElementById('search');

search.addEventListener('keyup',()=>{

    let value = search.value.toLowerCase();

    let filtered = products.filter(product=>
        product.name.toLowerCase().includes(value)
    );

    displayProducts(filtered);
});

window.onload=()=>{

    displayProducts(products);

    document.getElementById('cart-count').innerText = cart.length;
}