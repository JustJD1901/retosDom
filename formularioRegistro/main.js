const formRegistro = document.getElementById("formRegistro");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const edad = document.getElementById("edad");
const errorNombre = document.getElementById("errorNombre");
const errorCorreo = document.getElementById("errorCorreo");
const errorEdad = document.getElementById("errorEdad");
const resultado = document.getElementById("resultado");

formRegistro.addEventListener("submit", (evento) => {
    evento.preventDefault();
    errorNombre.textContent = nombre.value.trim() ? "" : "Escribe tu nombre.";
    errorCorreo.textContent = correo.value.includes("@") ? "" : "Escribe un correo que incluya @.";
    errorEdad.textContent = "";
    if (edad.value === "") {
        errorEdad.textContent = "Escribe tu edad.";
    } else if (edad.valueAsNumber < 18) {
        errorEdad.textContent = "Debes tener al menos 18 años.";
    }

    resultado.textContent = "";
    if (!errorNombre.textContent && !errorCorreo.textContent && !errorEdad.textContent) {
        resultado.textContent = "Registro completado correctamente.";
    }
});
