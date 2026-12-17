var personas = document.getElementById("personasDentro");
var personasContador = 0;
var aforo = document.getElementById("aforoMaximo");
var nuevoAforo = document.getElementById("nuevoMaximo");
var aforoActual = 10;
num = document.getElementById("num");

function entrada() {
    if (personasContador < aforoActual) {
        personasContador = personasContador + 1;
        if (personasContador == aforoActual) {
            num.style.color = "#ff0000";
        }
        else {
            num.style.color = "#000000";
        }
        num.innerText = personasContador;
    }
}

function salida() {
    if (personasContador > 0) {
        personasContador = personasContador - 1;
        num.innerText = personasContador;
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
        if (personasContador == aforoActual) {
            num.style.color = "#ff0000";
        }
        else {
            num.style.color = "#000000";
        }
    }
}