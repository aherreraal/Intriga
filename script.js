// CONTADOR HASTA EL DOMINGO
const contador = document.getElementById("contador");

// Cambia esta fecha al próximo domingo (año, mes-1, día, hora)
const fechaObjetivo = new Date(2026, 1, 15, 18, 0, 0); 
// EJEMPLO: 15 febrero 2026 6:00pm

function actualizarContador() {
    const ahora = new Date();
    const diferencia = fechaObjetivo - ahora;

    if (diferencia <= 0) {
        contador.innerHTML = "Es hoy...";
        return;
    }

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
    const segundos = Math.floor((diferencia / 1000) % 60);

    contador.innerHTML =
        dias + " días " +
        horas + " horas " +
        minutos + " min " +
        segundos + " seg";
}

setInterval(actualizarContador, 1000);

// BOTÓN SORPRESA
function revelar() {
    const mensaje = document.getElementById("mensaje");
    const musica = document.getElementById("musica");

    mensaje.classList.remove("oculto");
    mensaje.style.opacity = "1";

    mensaje.innerHTML = `
    ¿Cuál misterio me revelarás el domingo…? ... <br><br>
    Una nueva intriga surge 😮
    `;

    document.body.style.background = "linear-gradient(to bottom, #1a1a2e, #16213e)";

    musica.play();
}
