function addTask() {
  const input = document.getElementById('taskInput');
  const task = input.value.trim();
  if (task === '') return;
  
  const ul = document.getElementById('taskList');
  const li = document.createElement('li');
  li.textContent = task;
  ul.appendChild(li);
  
  input.value = '';
}

const products = [
  { name: "Laptop", category: "electronics", price: 500 },
  { name: "Shirt", category: "clothing", price: 200 },
  { name: "Phone", category: "electronics", price: 300 },
  { name: "Suit", category: "clothing", price: 400 }
];

function displayProducts(filtered = products) {
  const container = document.getElementById("productContainer");
  container.innerHTML = "";
  filtered.forEach(product => {
    const div = document.createElement("div");
    div.innerHTML = `${product.name} - ₹${product.price}`;
    container.appendChild(div);
  });
}

function filterProducts() {
  const category = document.getElementById("categoryFilter").value;
  const filtered = category === "all" ? products : products.filter(p => p.category === category);
  displayProducts(filtered);
}

function sortProducts() {
  const sort = document.getElementById("sortOption").value;
  let sorted = [...products];

  if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);

  filterProducts(); 
  displayProducts(sorted);
}

window.onload = () => {
  if (document.getElementById("productContainer")) {
    displayProducts();
  }
};