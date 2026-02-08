const shopItems = [
    {
        name: "Laptop",
        price: 1200,
        category: "Electronics",
        image: "https://p3-ofp.static.pub//fes/cms/2024/07/05/168i3xy73rq6jkpzcjy7c28crg80du921800.png"
    },
    {
        name: "Headphones",
        price: 200,
        category: "Accessories",
        image: "https://audionic.co/cdn/shop/files/hammer_120_black__5.webp?v=1764844559"

    },
    {
        name: "Smart Watch",
        price: 300,
        category: "Electronics",
        image: "https://boost-lifestyle.co/cdn/shop/files/Render1_212b5ddc-6476-4268-ad16-77d806241961.webp?v=1765548075&width=3240"
    },
    {
        name: "Coffee Maker",
        price: 80,
        category: "Home App",
        image: "https://ledmart.pk/wp-content/uploads/2024/10/Delonghi-BCO420-Coffee-Maker.jpg"
    },
    {
        name: "Sneakers",
        price: 120,
        category: "Fashion",
        image: "https://servis.pk/cdn/shop/files/L-AC-0100060BLACKFUCHSIA.jpg?v=1756670235"
    },
    {
        name: "Backpack",
        price: 50,
        category: "Fashion",
        image: "https://dynsol.pk/cdn/shop/files/7_69278d90-2721-4db7-b499-a3cf31af5987.jpg?v=1698224104"
    },

];

const container = document.getElementById('card-container');

// Using a loop as per requirements
shopItems.forEach((item) => {
    const cardHTML = `
        <div class="card">
            <img src="${item.image}" alt="${item.name}">
            <div class="card-content">
                <h3>${item.name}</h3>
                <p class="category">${item.category}</p>
                <p class="price">$${item.price}</p>
                <button class = "add-card">Add to Cart</button>
            </div>
        </div>
    `;
    container.innerHTML += cardHTML;
});