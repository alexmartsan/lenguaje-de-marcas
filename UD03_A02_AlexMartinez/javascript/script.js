var puntuacion1 = document.getElementById("puntuacion1");
var puntuacion2 = document.getElementById("puntuacion2");
var contador1 = 0;
var contador2 = 0;
function plus1() {
    contador1 = contador1 + 1
    puntuacion1.innerText = contador1
}
function plus2() {
    contador1 = contador1 + 2
    puntuacion1.innerText = contador1
}
function plus3() {
    contador1 = contador1 + 3
    puntuacion1.innerText = contador1
}

function guestPlus1() {
    contador1 = contador1 + 1
    puntuacion2.innerText = contador1
}
function guestPlus2() {
    contador1 = contador1 + 2
    puntuacion2.innerText = contador1
}
function guestPlus3() {
    contador1 = contador1 + 3
    puntuacion2.innerText = contador1
}

function newGame() {
    puntuacion1.innerText = 0
    puntuacion2.innerText = 0
}