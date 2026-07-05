# utileria.js

**Intituto Tecnológico de Oaxaca**
**Oscar Raziel Huerta García**
**Materia: Programación Web**
**7SC**

Librería de JavaScript puro (sin frameworks, sin dependencias externas) que centraliza las validaciones más comunes de formularios web. Con una sola línea de `<script>` tienes disponibles validaciones de correo, contraseña, edad, CURP y más.

---

## Instalación

```html
<script src="js/utileria.js"></script>
```

Las funciones quedan disponibles de forma global en tu página, sin necesidad de `import` ni `require`.

---

## Uso

### `validarCorreo(correo)`
Valida que una cadena tenga formato de correo electrónico válido.

```javascript
validarCorreo("raziel@ito.edu.mx"); // true
validarCorreo("raziel@ito");        // false
validarCorreo("sinArroba.com");     // false
```

---

### `soloLetras(texto)`
Verifica que el texto contenga únicamente letras (mayúsculas, minúsculas y vocales acentuadas). Acepta espacios.

```javascript
soloLetras("José Pérez"); // true
soloLetras("Juan123");    // false
soloLetras("Héctor Muñoz"); // true
```

---

### `validarLongitud(numero, maxLongitud)`
Valida que la representación en cadena de un número no supere la longitud máxima indicada.

```javascript
validarLongitud("4771234567", 10);   // true  (10 dígitos, justo en el límite)
validarLongitud("123456789012", 10); // false (12 dígitos, supera el límite)
validarLongitud(42, 5);              // true
```

---

### `calcularEdad(fechaNacimiento)`
Calcula la edad en años completos a partir de una fecha de nacimiento en formato `YYYY-MM-DD`.

```javascript
calcularEdad("2000-05-14"); // 26  (resultado depende de la fecha actual)
calcularEdad("1990-12-31"); // 35
```

---

### `esMayorDeEdad(fechaNacimiento)`
Devuelve `true` si la persona tiene 18 años o más.

```javascript
esMayorDeEdad("2000-05-14"); // true
esMayorDeEdad("2015-01-01"); // false
```

---

### `validarPassword(password)`
Valida que la contraseña tenga al menos 8 caracteres e incluya: mayúscula, minúscula, número y carácter especial (`@ . # $ ! % * ? &`).

```javascript
validarPassword("Clave123!");  // true
validarPassword("clave123");   // false  (sin mayúscula ni especial)
validarPassword("CLAVE123!");  // false  (sin minúscula)
```

---

### `validarTelefono(telefono)` — función propia
Valida que el teléfono tenga exactamente 10 dígitos numéricos. Internamente usa `validarLongitud` para verificar que no supere ni sea menor a 10 caracteres.

```javascript
validarTelefono("9511234567"); // true
validarTelefono("12345");      // false  (menos de 10 dígitos)
validarTelefono("9511234567890"); // false  (más de 10 dígitos)
validarTelefono("951-123-4567"); // false  (contiene guiones)
```

---

### `validarCURP(curp)` — función propia
Valida el formato oficial de la CURP mexicana (18 caracteres): letras iniciales, fecha, sexo, entidad federativa y dígito verificador.

```javascript
validarCURP("GOML850101HDFMRR09"); // true
validarCURP("ABC123");             // false  (formato incorrecto)
validarCURP("goml850101hdfmrr09"); // true   (no distingue mayúsculas)
```

---

### `validarNombreUsuario(usuario)` — función propia
Valida que un nombre de usuario: empiece con letra, no tenga espacios, use solo letras/números/guión bajo, y tenga entre 4 y 15 caracteres.

```javascript
validarNombreUsuario("raziel_dev");  // true
validarNombreUsuario("123usuario");  // false  (no empieza con letra)
validarNombreUsuario("yo");          // false  (menos de 4 caracteres)
validarNombreUsuario("nombre muy largo aqui"); // false (espacios y longitud)
```

---

### `sinPalabrasProhibidas(texto, listaProhibidas)` — función propia
Recorre el texto y verifica que no contenga ninguna de las palabras de la lista (sin distinción de mayúsculas).

```javascript
var prohibidas = ["spam", "odio", "insulto"];

sinPalabrasProhibidas("Hola, buen día", prohibidas);       // true
sinPalabrasProhibidas("Esto es puro spam basura", prohibidas); // false
```

---

## Integración en este repositorio

| Archivo | Funciones utilizadas |
|---|---|
| `index.html` | `soloLetras`, `validarLongitud` (dentro de `validarTelefono`), `validarPassword`, `calcularEdad`, `esMayorDeEdad` (modal), `validarCURP`, `validarNombreUsuario`, `sinPalabrasProhibidas` |
| `login.html` | `validarCorreo`, `validarPassword` |

---

## Capturas de pantalla

Las siguientes capturas muestran las funciones de la librería siendo probadas directamente en la consola del navegador.

![Resultados en consola de error en el index](img/consola_errores_index.png)

---

![Resultados en consola de error en el login](img/consola_errores_login.png)

---

![Resultados en consola de exito en el index](img/consola_exito_index.png)

---

![Resultados en consola de exito en el login](img/consola_exito_login.png)

---

Las siguientes capturas muestran las funciones de la librería siendo probadas directamente en el navegador (Errores).

![Error de nombre en el index](img/solo_letras.png)

---

![Error de telefono en el index](img/telefono.png)

---

![Error de CURP en el index](img/curp.png)

---

![Error de nombre de usuario en el index](img/nombre_usuario.png)

---

![Error de comentario en el index](img/mala_palabra.png)

---

![Error de contraseña en el index](img/contraseña.png)

---

![Error en en el login ](img/inicio_sesion.png)

---

Las siguientes capturas muestran las funciones de la librería siendo probadas directamente en el navegador (Exito).

![Resultados en de edad (Menor)](img/res_edad_mnr.png)

---

![Resultados en de edad (Mayor)](img/res_edad_myr.png)

---

![Login exitoso](img/exito_login.png)

---

## Video demo (máx. 1 min)



---

## Estructura del repositorio

```
/utileria-js
├── README.md
├── index.html
├── login.html
├── css/
│   └── styles.css
├── js/
│   ├── utileria.js
│   ├── index.js
│   └── login.js
└── img/
```
