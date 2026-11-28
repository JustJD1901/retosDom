const peso = document.getElementById("peso");
const estatura = document.getElementById("estatura");
const btnIMC = document.getElementById("btnIMC");
const resultadoIMC = document.getElementById("resultadoIMC");
const errorPeso = document.getElementById("errorPeso");
const errorEstatura = document.getElementById("errorEstatura");
const bgIMC = document.getElementById("bg-imc");

function validarEstatura() {
    if (estatura.value.trim() === "") {
        errorEstatura.classList.remove("hidden");
        estatura.classList.add("border-red-500");
        estatura.classList.remove("border-emerald-200");
    } else {
        errorEstatura.classList.add("hidden");
        estatura.classList.remove("border-red-500");
        estatura.classList.add("border-emerald-200");
    }
}

function validarPeso() {
    if (peso.value.trim() === "") {
        errorPeso.classList.remove("hidden");
        peso.classList.add("border-red-500");
        peso.classList.remove("border-emerald-200");
    } else {
        errorPeso.classList.add("hidden");
        peso.classList.remove("border-red-500");
        peso.classList.add("border-emerald-200");
    }
}

function calcularIMC(peso, estatura) {
    const imc = peso / (estatura * estatura);
    resultadoIMC.textContent = imc.toFixed(3);
    return imc
}

btnIMC.addEventListener("click", function () {
    validarEstatura();
    validarPeso();
    if (Number(peso.value) <= 0 || Number(estatura.value) <= 0) {
        resultadoIMC.textContent = "";
    }
    const imc = calcularIMC(peso.value, estatura.value);

    if (imc < 18.5) {
        bgIMC.classList.add("bg-blue-100")
        return
    }
    else if (imc < 25) {
        bgIMC.classList.add("bg-emerald-100")
        return
    }
    else if (imc < 30) {
        bgIMC.classList.add("bg-amber-100")
        return
    }
    else if (imc >= 30){
        bgIMC.classList.add("bg-red-100")
        return
    }
})