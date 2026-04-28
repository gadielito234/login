function login() {
    const usuario = document.getElementById("usuario").value;
    const password = document.getElementById("password").value;
    const error = document.getElementById("error");

    //supongamos que es una base de datos
    const usuarioCorrecto = "admin";
    const passWordCorrecto = "1234";

    if (usuario == usuarioCorrecto && password == passWordCorrecto) {
        alert("ingreso correctamente");

    } else {
        error.textContent = "Usuario o contraseña incorrectos";

    }
}