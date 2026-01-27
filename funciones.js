
  document.addEventListener("DOMContentLoaded", () => {
  let turnosOcupados = JSON.parse(localStorage.getItem("turnos")) || [];
  const inputFecha = document.getElementById("fechaTurno");
  const inputHora = document.getElementById("horaTurno");


  const btnAuth = document.getElementById("btnAuth");
  const authDialog = document.getElementById("authDialog");

  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  const goRegister = document.getElementById("goRegister");
  const goLogin = document.getElementById("goLogin");

  const form = document.getElementById("formTurno");
  const mensaje = document.getElementById("mensajeTurno");


  btnAuth.addEventListener("click", () => {
    authDialog.showModal();

    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
  });

  goRegister.addEventListener("click", (e) => {
    e.preventDefault();
    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");
  });

  goLogin.addEventListener("click", (e) => {
    e.preventDefault();
    registerForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
  });

  function turnoDisponible(fecha, hora) {
    return !turnosOcupados.some(turno =>
      turno.fecha === fecha && turno.hora === hora
    );
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const fechaElegida = inputFecha.value;
    const horaElegida = inputHora.value;

    if (!turnoDisponible(fechaElegida, horaElegida)) {
      alert("Ese turno ya está ocupado. Elegí otra fecha u horario.");
      return;
    }

    const nuevoTurno = {
      fecha: fechaElegida,
      hora: horaElegida
    };

    turnosOcupados.push(nuevoTurno);
    localStorage.setItem("turnos", JSON.stringify(turnosOcupados));

  mensaje.textContent = " Su turno se guardó exitosamente";
  mensaje.style.display = "block";

  setTimeout(() => {
    mensaje.style.display = "none";
  }, 4000);

form.reset();
  });

  });
