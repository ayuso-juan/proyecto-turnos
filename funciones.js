// ================================
// MODAL LOGIN / REGISTRO
// ================================

// Capturamos elementos
const btnAuth = document.getElementById("btnAuth");
const authDialog = document.getElementById("authDialog");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const goRegister = document.getElementById("goRegister");
const goLogin = document.getElementById("goLogin");

// Abrir modal
btnAuth.addEventListener("click", () => {
  authDialog.showModal();

  loginForm.classList.remove("hidden");
  registerForm.classList.add("hidden");
});

// Cambiar a registro
goRegister.addEventListener("click", (e) => {
  e.preventDefault();
  loginForm.classList.add("hidden");
  registerForm.classList.remove("hidden");
});

// Volver a login
goLogin.addEventListener("click", (e) => {
  e.preventDefault();
  registerForm.classList.add("hidden");
  loginForm.classList.remove("hidden");
});
