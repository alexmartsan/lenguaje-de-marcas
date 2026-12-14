personas = document.getElementById("personasDentro");
personasContador = 0;
aforo = document.getElementById("aforoMaximo");
nuevoAforo = document.getElementById("nuevoMaximo");
aforoActual = 10;

function entrada() {
    if (personasContador < 10) {
        personasContador = personasContador + 1;
        personaNum = personasContador.toString();
        if(personasContador = aforoActual){
            personaText.style.color = "#ff0000";
        }
        else{
            personaText.style.color = "#000000";
        }
        personas.innerText = "Personas dentro: " + personaNum;
    }
}

function salida() {
    if (personasContador > 0) {
        personasContador = personasContador - 1;
        personas.innerText = "Personas dentro: " + personasContador;
    }
}

function actualizar() {
    var valor = parseInt(nuevoAforo.value);

    if (valor < aforoActual) {
        alert("El nuevo aforo no puede ser inferior");
    }
    else {
        aforoActual = valor;
        aforo.innerText = "Aforo maximo: " + valor;
    }
}