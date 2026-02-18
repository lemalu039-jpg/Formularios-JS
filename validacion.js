let usuario = document.getElementById("usuario");
let password = document.getElementById("password");

let mensaje = document.getElementById("mensaje");
let mensajePassword = document.getElementById("mensajePassword");
let mensajeLogin = document.getElementById("mensajeLogin");

let formulario = document.getElementById("formulario");
let contador = document.getElementById("contador");

let intentos = 0;
let bloqueado = false;

usuario.addEventListener("input", function () {

    // Solo permitir letras, números, . - _
    this.value = this.value.replace(/[^a-zA-Z0-9._-]/g, "");

    if (this.value.length < 3) {
        mensaje.textContent = "Mínimo 3 caracteres.";
        mensaje.style.color = "red";
        this.style.borderColor = "red";
    } else {
        mensaje.textContent = "Usuario válido";
        mensaje.style.color = "green";
        this.style.borderColor = "green";
    }
});

function validarUsuario() {
    const regex = /^[a-zA-Z0-9._-]{3,}$/;

    if (!regex.test(usuario.value)) {
        mensaje.textContent = "Usuario inválido. Solo letras, números, ., -, _ y mínimo 3 caracteres.";
        mensaje.style.color = "red";
        usuario.style.borderColor = "red";
        return false;
    }

    return true;
}

password.addEventListener("input", function () {

    contador.textContent = this.value.length;

    if (this.value.length < 10) {
        mensajePassword.textContent = "Contraseña mínimo 10 caracteres";
        mensajePassword.style.color = "red";
        this.style.borderColor = "red";
        contador.style.color = "red";
    } else {
        mensajePassword.textContent = "Contraseña válida";
        mensajePassword.style.color = "green";
        this.style.borderColor = "green";
        contador.style.color = "green";
    }
});

function validarPassword() {
    if (password.value.length < 10) {
        return false;
    }
    return true;
}




formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    if (bloqueado) return;

    const userValido = validarUsuario();
    const passwordValida = validarPassword();

    if (userValido && passwordValida) {
        mensajeLogin.innerHTML = "<span class='text-success'>Datos correctos</span>";
        intentos = 0;
    } else {
        intentos++;
        mensajeLogin.innerHTML = "<span class='text-danger'>Datos incorrectos</span>";

        if (intentos >= 3) {
            bloquearFormulario();
        }
    }
});


function bloquearFormulario() {
    bloqueado = true;
    mensajeLogin.innerHTML = "<span class='text-danger'>Demasiados intentos. Espere 30 segundos.</span>";
    formulario.querySelector("button").disabled = true;
}


