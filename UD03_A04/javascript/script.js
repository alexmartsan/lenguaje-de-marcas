var megaman = document.getElementById("megaman");
var button = document.getElementById("button")
function run() {
    megaman.src = "img/Untitled.gif";
    button.value = "stop"
    button.onclick = function () { stop() }
}
function stop() {
    megaman.src = "img/sprites.png";
    button.value = "run"
    button.onclick = function () { run() }
}
