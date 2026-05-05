
if (!localStorage.getItem("loggedInUser")) {
  window.location.href = "login.html";
}


const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
const usernameEl = document.getElementById("username");

if (loggedUser && usernameEl) {
  usernameEl.textContent = loggedUser.username;
}


function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
}




const cartBtn = document.getElementById("cart-btn");
const favoritesBtn = document.getElementById("favorites-btn");
const cartDropdown = document.getElementById("cart-dropdown");
const favoritesDropdown = document.getElementById("favorites-dropdown");

function toggleDropdown(dropdown) {
  dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
}

cartBtn?.addEventListener("click", () => {
  toggleDropdown(cartDropdown);
  displayCartItems();
});

favoritesBtn?.addEventListener("click", () => {
  toggleDropdown(favoritesDropdown);
  displayFavoritesItems();
});

function displayCartItems() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const container = document.getElementById("cart-items");
  container.innerHTML = "";
  if (cart.length === 0) return container.innerHTML = "<p>Cart is empty</p>";
  cart.forEach(item => container.innerHTML += `<p>${item.name} - $${item.price}</p>`);
}

function displayFavoritesItems() {
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  const container = document.getElementById("favorites-items");
  container.innerHTML = "";
  if (favorites.length === 0) return container.innerHTML = "<p>No favorites yet</p>";
  favorites.forEach(item => container.innerHTML += `<p>${item.name} - $${item.price}</p>`);
}

