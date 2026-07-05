function validarLogin() {
    var correo = document.getElementById('correoLogin').value;
    var password = document.getElementById('passwordLogin').value;

    var correoOk = validarCorreo(correo);
    var passwordOk = validarPassword(password);

    console.log("--- Validación de Login ---");
    console.log("validarCorreo('" + correo + "') -> " + correoOk);
    console.log("validarPassword('" + password + "') -> " + passwordOk);

    if (correoOk) {
        document.getElementById('correo-error').style.display = 'none';
    } else {
        document.getElementById('correo-error').style.display = 'block';
    }

    if (passwordOk) {
        document.getElementById('password-login-error').style.display = 'none';
    } else {
        document.getElementById('password-login-error').style.display = 'block';
    }

    if (correoOk && passwordOk) {
        alert('Acceso concedido');
    } else {
        alert('Correo o contraseña no válidos');
    }
}

