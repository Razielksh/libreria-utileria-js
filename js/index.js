function validarFormulario() {
    var nombre = document.getElementById('nombre').value;
    var telefono = document.getElementById('telefono').value;
    var curp = document.getElementById('curp').value;
    var usuario = document.getElementById('usuario').value;
    var comentario = document.getElementById('comentario').value;
    var password = document.getElementById('password').value;
    var fecha = document.getElementById('fechaNacimiento').value;

    var palabrasProhibidas = ['spam', 'odio', 'insulto', 'basura', 'tonto', 'idiota'];

    var nombreOk = soloLetras(nombre) && nombre.trim() !== '';
    var telefonoOk = validarTelefono(telefono);
    var curpOk = validarCURP(curp);
    var usuarioOk = validarNombreUsuario(usuario);
    var comentarioOk = sinPalabrasProhibidas(comentario, palabrasProhibidas);
    var passwordOk = validarPassword(password);
    var fechaOk = fecha !== '';

    console.log("soloLetras('" + nombre + "') -> " + nombreOk);
    console.log("validarTelefono('" + telefono + "') -> " + telefonoOk);
    console.log("validarCURP('" + curp + "') -> " + curpOk);
    console.log("validarNombreUsuario('" + usuario + "') -> " + usuarioOk);
    console.log("sinPalabrasProhibidas('" + comentario + "', ...) -> " + comentarioOk);
    console.log("validarPassword('" + password + "') -> " + passwordOk);
    if (fechaOk) {
        console.log("calcularEdad('" + fecha + "') -> " + calcularEdad(fecha));
        console.log("esMayorDeEdad('" + fecha + "') -> " + esMayorDeEdad(fecha));
    }

    if (nombreOk) {
        document.getElementById('nombre-error').style.display = 'none';
    } else {
        document.getElementById('nombre-error').style.display = 'block';
    }

    if (telefonoOk) {
        document.getElementById('telefono-error').style.display = 'none';
    } else {
        document.getElementById('telefono-error').style.display = 'block';
    }

    if (curpOk) {
        document.getElementById('curp-error').style.display = 'none';
    } else {
        document.getElementById('curp-error').style.display = 'block';
    }

    if (usuarioOk) {
        document.getElementById('usuario-error').style.display = 'none';
    } else {
        document.getElementById('usuario-error').style.display = 'block';
    }

    if (comentarioOk) {
        document.getElementById('comentario-error').style.display = 'none';
    } else {
        document.getElementById('comentario-error').style.display = 'block';
    }

    if (passwordOk) {
        document.getElementById('password-error').style.display = 'none';
    } else {
        document.getElementById('password-error').style.display = 'block';
    }

    if (fecha === '') {
        alert('Selecciona una fecha primero');
        return;
    }

    if (nombreOk && telefonoOk && curpOk && usuarioOk && comentarioOk && passwordOk && fechaOk) {
        var edad = calcularEdad(fecha);
        var mayor = esMayorDeEdad(fecha);

        document.getElementById('edadTexto').innerText = edad + ' años';

        if (mayor === true) {
            document.getElementById('estadoTexto').innerText = 'Eres mayor de edad';
        } else {
            document.getElementById('estadoTexto').innerText = 'Eres menor de edad';
        }

        document.getElementById('modal').style.display = 'block';
    }
}

function cerrarModal() {
    document.getElementById('modal').style.display = 'none';
}

