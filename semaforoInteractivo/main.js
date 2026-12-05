const rojo = document.getElementById("rojo");
const amarillo = document.getElementById("amarillo");
const verde = document.getElementById("verde");
const estado = document.getElementById("estado");

function cambiarLuz(luz, color, mensaje) {
    rojo.classList.replace("bg-red-500", "bg-gray-600");
    amarillo.classList.replace("bg-yellow-400", "bg-gray-600");
    verde.classList.replace("bg-green-500", "bg-gray-600");
    luz.classList.replace("bg-gray-600", color);
    estado.textContent = mensaje;
}

document.getElementById("btnRojo").addEventListener("click", () => cambiarLuz(rojo, "bg-red-500", "Detente"));
document.getElementById("btnAmarillo").addEventListener("click", () => cambiarLuz(amarillo, "bg-yellow-400", "Precaución"));
document.getElementById("btnVerde").addEventListener("click", () => cambiarLuz(verde, "bg-green-500", "Puedes avanzar"));
