
// ABRIR Y CERRAR EL MENU EN CELULARES
function cambiarMenu() {
    var menu = document.getElementById("navegacion");
    menu.classList.toggle("abierto");
}

// MOSTRAR FECHA Y HORA ACTUALIZADAS
function actualizarHora() {
    var reloj = document.getElementById("reloj");

    if (reloj) {
        var ahora = new Date();
        reloj.textContent = ahora.toLocaleDateString("es-AR") + " - " +
            ahora.toLocaleTimeString("es-AR");
    }
}

actualizarHora();
setInterval(actualizarHora, 1000);

// MOSTRAR UN MENSAJE AL ENVIAR LOS FORMULARIOS
function enviarFormulario(evento) {
    evento.preventDefault();
    alert("¡Gracias! Tu respuesta fue recibida.");
    evento.target.reset();
}
