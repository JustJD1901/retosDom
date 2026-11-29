const contraseña = document.getElementById("contraseña");
const pista = document.getElementById("pista");

contraseña.addEventListener("input", () => {
    if(contraseña.value.length <= 0){
        pista.textContent = ""
    }else if(contraseña.value.length < 6){
        pista.textContent = "Contraseña muy corta"
        pista.classList.remove("text-yellow-400", "text-green-400")
        pista.classList.add("text-red-400")
    }else if(contraseña.value.length <= 9){
        pista.classList.remove("text-red-400", "text-green-400")
        pista.classList.add("text-yellow-400")
        pista.textContent = "Contraseña aceptable"
    }else{
        pista.classList.remove("text-yellow-400", "text-red-400")
        pista.classList.add("text-green-400")
        pista.textContent = "Contraseña fuerte"
    }
})  