const Producto = document.getElementById("inptProducto");
const Cantidad = document.getElementById("inptCantidad");
const Precio = document.getElementById("inptPrecio");
const Boton = document.getElementById("Btn");
const Lista = document.getElementById("listaProductos");
const Advertencia = document.getElementById("advertencia");

function calculoPrecioTotal(cantidad, precio) {
    return cantidad * precio;
}

function agregarProducto() {
    if(Producto.value == ""){
        Advertencia.classList.remove("hidden")
        Advertencia.classList.add("error");
        Advertencia.textContent = "Por favor, ingrese un producto"
        return
    }else {
    Advertencia.classList.add("hidden")
    const cantidad = Number(Cantidad.value);
    const precio = Number(Precio.value);

    const nuevaFila = Lista.insertRow();
    const celdaProducto = nuevaFila.insertCell();
    const celdaCantidad = nuevaFila.insertCell();
    const celdaPrecio = nuevaFila.insertCell();
    const celdaPrecioTotal = nuevaFila.insertCell();

    celdaProducto.innerText = Producto.value;
    celdaCantidad.innerText = cantidad;
    celdaPrecio.innerText = precio;
    celdaPrecioTotal.innerText = calculoPrecioTotal(cantidad, precio);
    }
}

Boton.addEventListener("click", agregarProducto);