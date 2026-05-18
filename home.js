

const products = [
    {
        name: "Wireless Headphones",
        price: 4500,
        quantity: 24,
        image: "https://picsum.photos/id/60/400/300"
    },
    {
        name: "Smart Watch Pro",
        price: 12500,
        quantity: 15,
        image: "https://picsum.photos/id/201/400/300"
    },
    {
        name: "Laptop Backpack",
        price: 3200,
        quantity: 45,
        image: "https://picsum.photos/id/251/400/300"
    },
    {
        name: "4K Webcam",
        price: 8900,
        quantity: 8,
        image: "https://picsum.photos/id/367/400/300"
    },
    {
        name: "Mechanical Keyboard",
        price: 6800,
        quantity: 31,
        image: "https://picsum.photos/id/201/400/300"
    }
];


const container = document.getElementById('product-container');


products.forEach(product => {
  
    const card = document.createElement('div');
    card.className = 'product-card';

  
    const formattedPrice = `KSh ${product.price.toLocaleString()}`;

  
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <div class="card-content">
            <h2>${product.name}</h2>
            <p class="price">${formattedPrice}</p>
            <p class="quantity">In stock: ${product.quantity} units</p>
            <button class="add-to-cart">Add to Cart</button>
        </div>
    `;

    container.appendChild(card);
});
/* const products = [...] → Array of objects (core requirement).
document.getElementById() → Selects the main container.
forEach() → Loops through every product.
document.createElement('div') → Creates a new card dynamically.
card.className = 'product-card' → Applies CSS styling.
innerHTML → Inserts all content (image, name, price, quantity, button) at once.
KSh ${product.price.toLocaleString()} → Formats price with commas (KES bonus).
appendChild(card) → Adds the completed card to the page. */