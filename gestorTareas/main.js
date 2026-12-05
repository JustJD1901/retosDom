const formTarea = document.getElementById("formTarea");
const nombreTarea = document.getElementById("nombreTarea");
const prioridad = document.getElementById("prioridad");
const pendientes = document.getElementById("pendientes");
const filtro = document.getElementById("filtro");
const listaTareas = document.getElementById("listaTareas");
const mensaje = document.getElementById("mensaje");

function actualizarLista() {
    let cantidadPendientes = 0;
    for (const tarea of listaTareas.children) {
        const completada = tarea.classList.contains("completada");
        if (!completada) cantidadPendientes++;
        tarea.hidden = (filtro.value === "pendientes" && completada)
            || (filtro.value === "completadas" && !completada);
    }
    pendientes.textContent = cantidadPendientes;
    mensaje.textContent = "";
}

formTarea.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const nombre = nombreTarea.value.trim();
    if (!nombre) return;

    const tarea = document.createElement("li");
    const descripcion = document.createElement("span");
    descripcion.textContent = `${nombre} (prioridad: ${prioridad.value})`;

    const btnCompletar = document.createElement("button");
    btnCompletar.className = "ml-2 rounded border border-gray-400 px-2 py-1";
    btnCompletar.textContent = "Completar";
    btnCompletar.addEventListener("click", () => {
        tarea.classList.add("completada");
        descripcion.classList.add("line-through");
        btnCompletar.disabled = true;
        actualizarLista();
    });

    const btnEliminar = document.createElement("button");
    btnEliminar.className = "ml-2 rounded border border-gray-400 px-2 py-1";
    btnEliminar.textContent = "Eliminar";
    btnEliminar.addEventListener("click", () => {
        tarea.remove();
        actualizarLista();
    });

    tarea.addEventListener("mouseenter", () => {
        const estado = tarea.classList.contains("completada") ? "completada" : "pendiente";
        mensaje.textContent = `${nombre}: ${estado}.`;
    });
    tarea.addEventListener("mouseleave", () => {
        mensaje.textContent = "";
    });

    tarea.append(descripcion, btnCompletar, btnEliminar);
    listaTareas.appendChild(tarea);
    nombreTarea.value = "";
    actualizarLista();
});

filtro.addEventListener("change", actualizarLista);
