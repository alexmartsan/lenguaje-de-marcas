
let porcentaje = 0;

function tip1() {
    porcentaje = 5;
    calcular();
}

function tip2() {
    porcentaje = 10;
    calcular();
}

function tip3() {
    porcentaje = 15;
    calcular();
}

function tip4() {
    porcentaje = 25;
    calcular();
}

function tip5() {
    porcentaje = 50;
    calcular();
}


function calcular() {


    let factura = parseFloat(document.getElementById("price").value);
    let personas = parseInt(document.getElementById("people").value);
    let resultadoPropina = document.getElementById("tip");
    let resultadoTotal = document.getElementById("total");

    let propina = factura * (porcentaje / 100);
    let propinaPersona = propina / personas;

    let totalPersona = (factura + propina) / personas;

    resultadoPropina.textContent = "$" + propinaPersona.toFixed(2);
    resultadoTotal.textContent = "$" + totalPersona.toFixed(2);
}

