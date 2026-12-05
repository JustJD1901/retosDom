const numero = document.getElementById("numero");
const btnGenerar = document.getElementById("btnGenerar");
const errorNumero = document.getElementById("errorNumero");
const tabla = document.getElementById("tabla");
const filas = document.getElementById("filas");

btnGenerar.addEventListener("click", () => {
    filas.replaceChildren();
    const valor = numero.valueAsNumber;
    if (!Number.isFinite(valor)) {
        errorNumero.textContent = "Escribe un número.";
        tabla.hidden = true;
        return;
    }

    errorNumero.textContent = "";
    for (let i = 1; i <= 10; i++) {
        const fila = filas.insertRow();
        const operacion = fila.insertCell();
        const resultado = fila.insertCell();
        operacion.className = "border px-3 py-1";
        resultado.className = "border px-3 py-1";
        operacion.textContent = `${valor} × ${i}`;
        resultado.textContent = valor * i;
    }
    tabla.hidden = false;
});
