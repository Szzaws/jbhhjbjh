let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function addProduct(name, price) {
  cart.push({ name, price });
  saveCart();
  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
}

function renderCart() {
  const cartEl = document.getElementById('cart');
  const totalEl = document.getElementById('total');

  cartEl.innerHTML = '';
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const li = document.createElement('li');
    li.innerHTML = `
      ${item.name} - ${item.price} ريال
      <button onclick="removeItem(${index})">❌</button>
    `;
    cartEl.appendChild(li);
  });

  totalEl.innerText = `الإجمالي: ${total} ريال`;
}

renderCart();