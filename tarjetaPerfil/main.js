const nombre = document.getElementById("nombre")
const profesion = document.getElementById("profesion")
const urlImg = document.getElementById("urlImg")
const nombreTarjeta = document.getElementById("nombreTarjeta")
const profesionTarjeta = document.getElementById("profesionTarjeta")
const imagen = document.getElementById("imagen")

nombre.addEventListener("input", () => {
    nombreTarjeta.textContent = nombre.value;
})

profesion.addEventListener("input", () => {
    profesionTarjeta.textContent = profesion.value;
})

urlImg.addEventListener("input", () => {
    imagen.src = urlImg.value;
})