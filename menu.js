// Categories and dishes data
const menuData = [
  {
    name: "soups",
    image: "soups.jpg",
    dishes: [
      { name: "Tomato Soup", price: 150 },
      { name: "Sweet Corn Soup", price: 160 },
      { name: "Hot and Sour Soup", price: 170 },
      { name: "Manchow Soup", price: 170 },
      { name: "Veg Clear Soup", price: 140 },
      { name: "Cream of Mushroom Soup", price: 180 },
      { name: "Chicken Clear Soup", price: 190 },
      { name: "Chicken Manchow Soup", price: 200 },
      { name: "Mutton Soup", price: 220 },
      { name: "Prawn Soup", price: 240 }
    ]
  },
  {
    name: "Veg Starters",
    image: "veg-s.webp",
    dishes: [
      { name: "Baby Corn Manchuria", price: 180 },
      { name: "Paneer Tikka", price: 200 },
      { name: "Chilli Mushroom", price: 160 },
      { name: "Gobi 65", price: 150 },
      { name: "Crispy Corn", price: 170 },
      { name: "Veg Spring Roll", price: 140 },
      { name: "Paneer Manchurian", price: 190 },
      { name: "Chilli Paneer", price: 180 },
      { name: "Stuffed Mushroom", price: 210 },
      { name: "Hara Bhara Kebab", price: 160 },
      { name: "Vegetable Cutlet", price: 130 },
      { name: "Cheese Balls", price: 200 },
      { name: "Tandoori Aloo", price: 190 },
      { name: "Veg Lollipop", price: 150 },
      { name: "Crispy Veg", price: 160 }
    ]
  },
  {
    name: "Veg Biryani's",
    image: "veg-biryani.avif",
    dishes: [
      { name: "Hyderabadi Veg Biryani", price: 220 },
      { name: "Paneer Biryani", price: 240 },
      { name: "Veg Dum Biryani", price: 210 },
      { name: "Mushroom Biryani", price: 230 },
      { name: "Baby Corn Biryani", price: 225 },
      { name: "Cashew Biryani", price: 250 },
      { name: "Soya Chunk Biryani", price: 220 },
      { name: "Mixed Veg Biryani", price: 200 },
      { name: "Jeera Veg Biryani", price: 190 },
      { name: "Veg Fried Rice", price: 180 }
    ]
  },
  {
    name: "Non-Veg Starters",
    image: "vegstarters.webp",
    dishes: [
      { name: "Chicken 65", price: 200 },
      { name: "Pepper Chicken", price: 230 },
      { name: "Fish Fry", price: 250 },
      { name: "Chicken Manchurian", price: 220 },
      { name: "Chilli Chicken", price: 210 },
      { name: "Apollo Fish", price: 260 },
      { name: "Prawns 65", price: 280 },
      { name: "Lemon Chicken", price: 230 },
      { name: "Tandoori Chicken", price: 300 },
      { name: "Chicken Lollipop", price: 240 },
      { name: "Grilled Chicken", price: 320 },
      { name: "Egg 65", price: 180 },
      { name: "Dragon Chicken", price: 250 },
      { name: "Chicken Wings", price: 220 },
      { name: "Crispy Prawns", price: 290 }
    ]
  },
  {
    name: "Non-Veg Biryani's",
    image: "nonveg_biryani.jpg",
    dishes: [
      { name: "Chicken Dum Biryani", price: 280 },
      { name: "Mutton Biryani", price: 340 },
      { name: "Prawns Biryani", price: 360 },
      { name: "Egg Biryani", price: 220 },
      { name: "Chicken Fry Piece Biryani", price: 300 },
      { name: "Mutton Fry Biryani", price: 360 },
      { name: "Boneless Chicken Biryani", price: 310 },
      { name: "Special Chicken Biryani", price: 330 },
      { name: "Keema Biryani", price: 340 },
      { name: "Fish Biryani", price: 350 },
      { name: "Mixed Non-Veg Biryani", price: 380 },
      { name: "Chicken Tikka Biryani", price: 320 },
      { name: "Spicy Chicken Biryani", price: 300 },
      { name: "Hyderabadi Chicken Biryani", price: 290 },
      { name: "Prawns Fry Biryani", price: 370 }
    ]
  },
  {
    name: "Veg Curries & Gravies",
    image: "veg-curry.jpg",
    dishes: [
      { name: "Paneer Butter Masala", price: 190 },
      { name: "Vegetable Kurma", price: 160 },
      { name: "Chana Masala", price: 150 },
      { name: "Dal Tadka", price: 140 },
      { name: "Aloo Gobi", price: 150 },
      { name: "Mutter Paneer", price: 180 },
      { name: "Bhindi Fry", price: 160 },
      { name: "Mixed Veg Curry", price: 170 },
      { name: "Palak Paneer", price: 190 },
      { name: "Paneer Tikka Masala", price: 200 },
      { name: "Kadai Paneer", price: 190 },
      { name: "Baingan Masala", price: 150 },
      { name: "Cabbage Curry", price: 130 }
    ]
  },
  {
    name: "Non-Veg Curries & Gravies",
    image: "nonveg_curry.webp",
    dishes: [
      { name: "Chicken Curry", price: 220 },
      { name: "Mutton Curry", price: 280 },
      { name: "Prawn Masala", price: 320 },
      { name: "Fish Curry (Meen Kuzhambu)", price: 250 },
      { name: "Chicken Chettinad", price: 240 },
      { name: "Mutton Rogan Josh", price: 300 },
      { name: "Egg Curry", price: 180 },
      { name: "Butter Chicken", price: 260 },
      { name: "Kadai Chicken", price: 250 },
      { name: "Mutton Korma", price: 310 }
    ]
  },
  {
    name: "desserts",
    image: "Desserts.jpg",
    dishes: [
      { name: "Butterscotch Ice Cream", price: 70 },
      { name: "Chocolate Ice Cream", price: 80 },
      { name: "Vanilla Ice Cream", price: 60 },
      { name: "Strawberry Ice Cream", price: 75 },
      { name: "Hot Chocolate Brownie", price: 150 },
      { name: "Choco Lava Cake", price: 130 },
      { name: "Red Velvet Pastry", price: 120 },
      { name: "Black Forest Cake", price: 180 },
      { name: "Chocolate Truffle Cake", price: 190 },
      { name: "Cheesecake Slice", price: 200 },
      { name: "Cupcake (Chocolate)", price: 90 },
      { name: "Brownie with Ice Cream", price: 170 },
      { name: "Fruit Pastry", price: 110 },
      { name: "Caramel Pudding", price: 100 },
      { name: "Tiramisu", price: 210 }
    ]
  }
];

const mainHeading = document.getElementById("main-heading");
const categorySection = document.getElementById("category-section");
const dishSection = document.getElementById("dish-section");
const backBtn = document.getElementById("back-btn");
const goToCartBtn = document.getElementById("go-to-cart-btn");

// Read cart from localStorage (defensive)
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Display all categories
function displayCategories() {
  mainHeading.textContent = "Our Menu";
  categorySection.innerHTML = "";
  menuData.forEach((cat, index) => {
    const card = document.createElement("div");
    card.classList.add("category-card");
    card.innerHTML = `
      <img src="${cat.image}" alt="${cat.name}">
      <h3>${cat.name}</h3>
    `;
    card.addEventListener("click", () => showDishes(index));
    categorySection.appendChild(card);
  });

  categorySection.style.display = "grid";
  dishSection.style.display = "none";
  backBtn.style.display = "none";
  goToCartBtn.style.display = "block";
}

// Show dishes for a specific category
function showDishes(categoryIndex) {
  const category = menuData[categoryIndex];
  mainHeading.textContent = category.name;
  dishSection.innerHTML = "";

  category.dishes.forEach(dish => {
    const dishCard = document.createElement("div");
    dishCard.classList.add("dish-card");

    const quantityDropdown = document.createElement("select");
    quantityDropdown.classList.add("quantity-dropdown");
    for (let i = 1; i <= 10; i++) {
      const option = document.createElement("option");
      option.value = i;
      option.textContent = i;
      quantityDropdown.appendChild(option);
    }

    const orderBtn = document.createElement("button");
    orderBtn.classList.add("order-btn");
    orderBtn.textContent = "Add to Cart";

    orderBtn.addEventListener("click", () => {
      // ensure numeric quantity
      const qty = parseInt(quantityDropdown.value, 10) || 1;
      addToCart(dish.name, dish.price, qty);
    });

    dishCard.innerHTML = `
      <h4>${dish.name}</h4>
      <p>Price: ₹${dish.price}</p>
    `;
    const controlsDiv = document.createElement("div");
    controlsDiv.classList.add("controls");
    controlsDiv.appendChild(quantityDropdown);
    controlsDiv.appendChild(orderBtn);
    dishCard.appendChild(controlsDiv);

    dishSection.appendChild(dishCard);
  });

  categorySection.style.display = "none";
  dishSection.style.display = "grid";
  backBtn.style.display = "inline-block";
}

// Add to cart — now uses numeric math and normalizes any existing item
function addToCart(name, price, quantity) {
  // ensure cart is current and in array form
  cart = Array.isArray(cart) ? cart : [];

  // find existing by name
  const existingItem = cart.find(item => item.name === name);
  if (existingItem) {
    // coerce existing quantity to number before adding
    existingItem.quantity = (Number(existingItem.quantity) || 0) + Number(quantity);
    existingItem.total = Number(existingItem.quantity) * Number(price);
  } else {
    // push normalized item
    cart.push({
      name: name,
      price: Number(price) || 0,
      quantity: Number(quantity) || 0,
      total: (Number(quantity) || 0) * (Number(price) || 0)
    });
  }

  // persist normalized cart
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${quantity} x ${name} added to cart!`);
}

// Back button
backBtn.addEventListener("click", () => {
  displayCategories();
});

// Go to cart
goToCartBtn.addEventListener("click", () => {
  window.location.href = "cart.html";
});

// Initialize
displayCategories();
