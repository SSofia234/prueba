document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault(); // Evita que se recargue la página

  const usuario = document.getElementById('usuario').value.trim();
  const password = document.getElementById('password').value.trim();
  const error = document.getElementById('error');

  // Validación de usuario y contraseña
  if (usuario === "" || password === "") {
    error.textContent = "Todos los campos son obligatorios";
    return;
  }

  // Validación de contraseña: mínimo 6 caracteres, al menos 1 número y 1 letra
  const regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
  if (!regex.test(password)) {
    error.textContent = "La contraseña debe tener mínimo 6 caracteres, incluyendo letras y números";
    return;
  }

  // Si todo está bien
  error.textContent = "";
  alert("Login exitoso");
  // Aquí puedes redirigir a otra página, ejemplo:
  // window.location.href = "dashboard.html";
});
