let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItemsContainer = document.getElementById("cart-items");
const cartTotalElement = document.getElementById("cart-total");
const checkoutForm = document.querySelector("form");

function renderCart() {
  cartItemsContainer.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;
    cartItemsContainer.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>${item.quantity}</td>
        <td>R$ ${(item.price * item.quantity).toFixed(2)}</td>
      </tr>
    `;
  });

  cartTotalElement.innerHTML = `<strong>R$ ${total.toFixed(2)}</strong>`;
}

checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (cart.length === 0) {
    alert("Carrinho vazio!");
    return;
  }

  alert("Compra finalizada com sucesso!");

  // Limpa carrinho
  cart = [];
  localStorage.removeItem("cart");
  renderCart();

  // Redireciona para a página inicial após 1 segundo
  setTimeout(() => {
    window.location.href = "index.html";
  }, 1000);
});

renderCart();
