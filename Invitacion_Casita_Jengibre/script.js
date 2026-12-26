
const sobre = document.getElementById("sobre");
const escena = document.getElementById("escena");
const aceptar = document.getElementById("aceptar");
const nieve = document.getElementById("nieve");

const contenedor = document.querySelector(".contenedor");
const pantallaCita = document.getElementById("pantallaCita");
const volver = document.getElementById("volver");

const compras = document.querySelectorAll(
    ".lista-compras input[type='checkbox']"
);

const contador = document.getElementById("contador");

// ABRIR EL SOBRE
sobre.addEventListener("click", () => {
    escena.classList.add("abriendo");
    sobre.disabled = true;
});

// IR A NUESTRA CITA
aceptar.addEventListener("click", () => {
    contenedor.classList.add("mostrar-cita");
    pantallaCita.classList.add("visible");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// REGRESAR A LA CARTA
volver.addEventListener("click", () => {
    contenedor.classList.remove("mostrar-cita");
    pantallaCita.classList.remove("visible");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// ACTUALIZAR LISTA DE COMPRAS
function actualizarCompras() {
    const completadas = document.querySelectorAll(
        ".lista-compras input:checked"
    ).length;

    contador.textContent =
        `${completadas} de ${compras.length} cosas listas`;
}

compras.forEach((checkbox) => {
    checkbox.addEventListener("change", actualizarCompras);
});

// CREAR COPOS DE NIEVE
for (let i = 0; i < 65; i++) {
    const copo = document.createElement("span");

    copo.classList.add("copo");
    copo.textContent = "❄";

    copo.style.left = Math.random() * 100 + "%";

    copo.style.fontSize =
        (8 + Math.random() * 17) + "px";

    copo.style.animationDuration =
        (6 + Math.random() * 9) + "s";

    copo.style.animationDelay =
        (-Math.random() * 15) + "s";

    nieve.appendChild(copo);
}

// =======================================
// CUENTA REGRESIVA DE NUESTRA CITA
// =======================================

// 2 de enero de 2027, 1:00 p. m.
// Horario del centro de México

const fechaCita = new Date(
    "2027-01-02T13:00:00-06:00"
).getTime();

// Elementos del contador

const elementoDias = document.getElementById("dias");
const elementoHoras = document.getElementById("horas");
const elementoMinutos = document.getElementById("minutos");
const elementoSegundos = document.getElementById("segundos");

const mensajeContador =
    document.getElementById("mensajeContador");

// Formatear a dos dígitos

function formatoTiempo(numero) {
    return String(numero).padStart(2, "0");
}

// Actualizar cuenta regresiva

function actualizarCuentaRegresiva() {

    const ahora = new Date().getTime();

    const diferencia = fechaCita - ahora;

    // Cuando llegue el día de la cita

    if (diferencia <= 0) {

        elementoDias.textContent = "00";
        elementoHoras.textContent = "00";
        elementoMinutos.textContent = "00";
        elementoSegundos.textContent = "00";

        mensajeContador.textContent =
            "¡Llegó nuestro día especial! " +
            "A disfrutar nuestra cita. ❤️🏠🍪";

        clearInterval(intervaloCuenta);
        return;
    }

    // Calcular tiempo restante

    const dias = Math.floor(
        diferencia / (1000 * 60 * 60 * 24)
    );

    const horas = Math.floor(
        (diferencia / (1000 * 60 * 60)) % 24
    );

    const minutos = Math.floor(
        (diferencia / (1000 * 60)) % 60
    );

    const segundos = Math.floor(
        (diferencia / 1000) % 60
    );

    // Actualizar valores

    elementoDias.textContent =
        formatoTiempo(dias);

    elementoHoras.textContent =
        formatoTiempo(horas);

    elementoMinutos.textContent =
        formatoTiempo(minutos);

    elementoSegundos.textContent =
        formatoTiempo(segundos);
}

// Ejecutar cada segundo

const intervaloCuenta = setInterval(
    actualizarCuentaRegresiva,
    1000
);

// Mostrar los valores inmediatamente

actualizarCuentaRegresiva();
