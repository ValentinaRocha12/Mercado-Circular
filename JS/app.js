
const btnLogin = document.getElementById("btnLogin");
const usuario = document.getElementById("usuario");
const password = document.getElementById("password");
const rol = document.getElementById("rol");

btnLogin.addEventListener("click", function() {

    const nombreIngresado = usuario.value;
    const clave = password.value;
    const rolSeleccionado = rol.value;

    if (nombreIngresado === "" || clave === "" || rolSeleccionado === "") {
        alert("Completa todos los campos, por favor");
        return;
    }

    sessionStorage.setItem("usuario", nombreIngresado);
    sessionStorage.setItem("password", clave);
    sessionStorage.setItem("rol", rolSeleccionado);

    if (rolSeleccionado === "admin") {
        window.location.href = "administrador.html";
    }
    else if (rolSeleccionado === "fabrica") {
        window.location.href = "fabrica.html";
    }

});
