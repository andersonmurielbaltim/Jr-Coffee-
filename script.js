// Seleciona todos os botões de "Adicionar ao Carrinho"
const addToCartButtons = document.querySelectorAll(".menu .box .btn");

// Ícone do carrinho
const cartIcon = document.querySelector('.icons img[alt="shopping-cart--v1"]');

// Ícone de busca
const searchIcon = document.querySelector('.icons img[alt="search--v1"]');

// Cria um campo de busca
const searchInput = document.createElement("input");
searchInput.type = "text";
searchInput.placeholder = "Pesquisar no menu...";
searchInput.style.display = "none";
searchInput.style.padding = "0.5rem";
searchInput.style.marginLeft = "1rem";
searchInput.style.borderRadius = "5px";
searchInput.style.border = "1px solid #ccc";
searchInput.style.fontSize = "1.4rem";
document.querySelector(".icons").appendChild(searchInput);

// Função para redirecionar ao checkout
function goToCheckout() {
  window.location.href = "checkout.html";
}

// Função para adicionar item ao carrinho no localStorage
function addToCart(productName, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name: productName, price: price, quantity: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Evento: clicar no botão "Adicionar ao Carrinho"
addToCartButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const box = btn.closest(".box");
    const productName = box.querySelector("h3").innerText;
    const productPrice = parseFloat(
      box.querySelector(".price").innerText.replace("R$", "").replace(",", ".")
    );
    addToCart(productName, productPrice);
    alert(`${productName} adicionado ao carrinho!`);
    goToCheckout();
  });
});

// Evento: clicar no ícone do carrinho
cartIcon.addEventListener("click", () => {
  goToCheckout();
});

// Evento: clique na lupa
searchIcon.addEventListener("click", () => {
  searchInput.style.display =
    searchInput.style.display === "none" ? "inline-block" : "none";
  if (searchInput.style.display === "inline-block") searchInput.focus();
});

// Rolagem suave
document.querySelectorAll('.navbar a[href^="#"]').forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 70,
        behavior: "smooth",
      });
    }
  });
});

// Efeito nos botões
document.querySelectorAll(".btn").forEach((btn) => {
  btn.addEventListener("mouseenter", () => {
    btn.style.transform = "scale(1.05)";
  });
  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "scale(1)";
  });
});

// Atualiza automaticamente o ano no rodapé
document.getElementById("year").textContent = new Date().getFullYear();
