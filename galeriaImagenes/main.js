const imagenPrincipal = document.getElementById("imagenPrincipal");
const tituloImagen = document.getElementById("tituloImagen");
const miniaturas = document.querySelectorAll(".miniatura");

miniaturas.forEach((miniatura) => {
    miniatura.addEventListener("click", () => {
        const imagen = miniatura.querySelector("img");
        imagenPrincipal.src = imagen.src;
        imagenPrincipal.alt = imagen.alt;
        tituloImagen.textContent = imagen.alt;

        const anterior = document.querySelector(".miniatura.activa");
        anterior.classList.remove("activa");
        anterior.classList.replace("border-blue-700", "border-transparent");
        anterior.setAttribute("aria-pressed", "false");
        miniatura.classList.add("activa");
        miniatura.classList.replace("border-transparent", "border-blue-700");
        miniatura.setAttribute("aria-pressed", "true");
    });
});
