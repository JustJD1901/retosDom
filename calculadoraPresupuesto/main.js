const presupuesto = document.getElementById("presupuesto");
const formGasto = document.getElementById("formGasto");
const nombreGasto = document.getElementById("nombreGasto");
const valorGasto = document.getElementById("valorGasto");
const listaGastos = document.getElementById("listaGastos");
const inicial = document.getElementById("inicial");
const gastado = document.getElementById("gastado");
const restante = document.getElementById("restante");
const aviso = document.getElementById("aviso");
let gastadoCentavos = 0;

function actualizarResumen() {
    const presupuestoCentavos = Math.round(Number(presupuesto.value) * 100);
    const saldoCentavos = presupuestoCentavos - gastadoCentavos;
    inicial.textContent = (presupuestoCentavos / 100).toFixed(2);
    gastado.textContent = (gastadoCentavos / 100).toFixed(2);
    restante.textContent = (saldoCentavos / 100).toFixed(2);
    restante.classList.toggle("text-red-700", saldoCentavos < 0);
    aviso.textContent = saldoCentavos < 0 ? "Has superado tu presupuesto" : "";
}

presupuesto.addEventListener("input", actualizarResumen);

formGasto.addEventListener("submit", (evento) => {
    evento.preventDefault();
    if (presupuesto.value === "" || !presupuesto.validity.valid) {
        aviso.textContent = "Escribe un presupuesto inicial válido.";
        presupuesto.focus();
        return;
    }
    const nombre = nombreGasto.value.trim();
    if (!nombre) {
        aviso.textContent = "Escribe el nombre del gasto.";
        nombreGasto.focus();
        return;
    }

    const valor = valorGasto.valueAsNumber;
    const gasto = document.createElement("li");
    gasto.textContent = `${nombre}: ${valor.toFixed(2)}`;
    listaGastos.appendChild(gasto);
    gastadoCentavos += Math.round(valor * 100);
    actualizarResumen();
    formGasto.reset();
});
