import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../public/css/main.css';
import Game from './game.js';
import Swal from 'sweetalert2';

const BACKGROUND_CLASSES = [
    "bg-battle-1",
    "bg-battle-2",
    "bg-battle-3",
];

let player1;
let player2;
let personaje1 = "";
let personaje2 = "";
let turno = 1;
let gameOver = false;

let btn_py1 = document.getElementById("btn_py1");
let btn_py2 = document.getElementById("btn_py2");
let seleccion1 = document.getElementById("seleccion_personaje1");
let seleccion2 = document.getElementById("seleccion_personaje2");

let savedUsername1 = "";
let savedUsername2 = "";
let savedPersonaje1 = "";
let savedPersonaje2 = "";

let score = {
    player1: 0,
    player2: 0
};

const accionesPersonaje = {
    "Cell": {
        "basico": { imagen: "Cell/basico.png", msj: "¡Me siento... Perfecto!" },
        "especial": { imagen: "Cell/especial.png", msj: "¡El Super Kamehameha!" },
        "semilla": { imagen: "Cell/curar.png", msj: "He absorbido tu miedo." },
        "ki": { imagen: "Cell/energia.png", msj: "¡Te haré pedazos!" }
    },
    "Gohan": {
        "basico": { imagen: "Gohan/basico.png", msj: "¡No te lo perdonaré!" },
        "especial": { imagen: "Gohan/especial.png", msj: "¡Kamehameha !" },
        "semilla": { imagen: "Gohan/curar.png", msj: "He superado mis límites." },
        "ki": { imagen: "Gohan/energia.png", msj: "¡Mi furia es mi poder!" }
    },
    "Goku": {
        "basico": { imagen: "Goku/basico.png", msj: "¡Prepárate para perder!" },
        "especial": { imagen: "Goku/especial.png", msj: "¡Kamehameha!" },
        "semilla": { imagen: "Goku/curar.png", msj: "¡Gracias, un Senzu!" },
        "ki": { imagen: "Goku/energia.png", msj: "¡Kaio-ken!" }
    },
    "Veguetta": {
        "basico": { imagen: "Veguetta/basico.png", msj: "¡Insecto, mira mi poder!" },
        "especial": { imagen: "Veguetta/especial.png", msj: "¡Big Bang Attack!" },
        "semilla": { imagen: "Veguetta/curar.png", msj: "¡No necesito de eso!" },
        "ki": { imagen: "Veguetta/energia.png", msj: "¡Este es mi orgullo!" }
    },
    "Trunks": {
        "basico": { imagen: "Trunks/basico.png", msj: "¡Debo cambiar el futuro!" },
        "especial": { imagen: "Trunks/especial.png", msj: "¡Burning Attack!" },
        "semilla": { imagen: "Trunks/curar.png", msj: "El futuro me necesita." },
        "ki": { imagen: "Trunks/energia.png", msj: "¡Por el bien de mi época!" }
    },
    "Pikoro": {
        "basico": { imagen: "Pikoro/basico.png", msj: "¡No te distraigas!" },
        "especial": { imagen: "Pikoro/especial.png", msj: "¡Makankosappo!" },
        "semilla": { imagen: "Pikoro/curar.png", msj: "He regenerado mi cuerpo." },
        "ki": { imagen: "Pikoro/energia.png", msj: "¡Aún tengo trucos!" }
    },
    "Gogueta": {
        "basico": { imagen: "Gogueta/basico.png", msj: "No soy Goku ni Vegeta." },
        "especial": { imagen: "Gogueta/especial.png", msj: "¡Big Bang Kamehameha!" },
        "semilla": { imagen: "Gogueta/curar.png", msj: "El trabajo está hecho." },
        "ki": { imagen: "Gogueta/energia.png", msj: "¡Es hora de la diversión!" }
    },
    "Veguito": {
        "basico": { imagen: "Veguito/basico.png", msj: "¿Te diviertes, mocoso?" },
        "especial": { imagen: "Veguito/especial.png", msj: "¡Final Kamehameha!" },
        "semilla": { imagen: "Veguito/curar.png", msj: "Este cuerpo es invencible." },
        "ki": { imagen: "Veguito/energia.png", msj: "¡Yosha!" }
    },
    "Broly": {
        "basico": { imagen: "Broly/basico.gif", msj: "¡KAKAROTOOO!" },
        "especial": { imagen: "Broly/especial.png", msj: "¡¡El Planeta Destructor!!" },
        "semilla": { imagen: "Broly/curar.png", msj: "El dolor solo me da más furia." },
        "ki": { imagen: "Broly/energia.png", msj: "¡¡PODER LEGENDARIO!!" }
    },
    "Gokublack": {
        "basico": { imagen: "Gokublack/basico.png", msj: "Este es el juicio divino." },
        "especial": { imagen: "Gokublack/especial.png", msj: "¡Lanza de la Justicia!" },
        "semilla": { imagen: "Gokublack/curar.png", msj: "Mi forma se hace más hermosa." },
        "ki": { imagen: "Gokublack/energia.png", msj: "¡Te aniquilaré en nombre de la justicia!" }
    }
};

const cambiarFondoAleatorio = () => {
    const body = document.body;
    const clasesExistentes = body.className.split(' ').filter(c => c.startsWith('bg-battle-'));
    clasesExistentes.forEach(c => body.classList.remove(c));
    const indiceAleatorio = Math.floor(Math.random() * BACKGROUND_CLASSES.length);
    const nuevaClase = BACKGROUND_CLASSES[indiceAleatorio];
    body.classList.add(nuevaClase);
};

const alertaAtk = (personaje, accion) => {
    if (!accionesPersonaje[personaje] || !accionesPersonaje[personaje][accion]) {
        console.error("Acción o Personaje no existe");
        return;
    }
    Swal.fire({
        title: accionesPersonaje[personaje][accion].msj,
        imageUrl: `./public/img/${accionesPersonaje[personaje][accion].imagen}`,
        imageWidth: 300,
        imageHeight: 300,
        imageAlt: 'Imagen de ataque',
        background: "rgba(223, 28, 28, 0)",
        color: "#ffffff",
        backdrop: `rgba(46, 136, 233, 0.73)`,
        showConfirmButton: false,
        timer: 2000,
    });
};

const alertaRecursoInsuficiente = (recurso) => {
    Swal.fire({
        icon: 'warning',
        title: 'Recursos Insuficientes',
        text: `No tienes suficiente ${recurso} para realizar este ataque.`,
        showConfirmButton: false,
        timer: 1500
    });
};

const cambiarSeleccion = (botones, seleccionado, color) => {
    botones.forEach(btn => {
        if (btn.querySelector("img").title === seleccionado) {
            btn.classList.remove(color);
            btn.classList.add("btn-warning");
        } else {
            btn.classList.remove("btn-warning");
            btn.classList.add(color);
        }
    });
};

const limpiarSelecciones = (botones, color) => {
    botones.forEach(btn => {
        btn.classList.remove("btn-warning");
        btn.classList.add(color);
    });
};

const actualizarTablaRevancha = () => {
    const tabla = document.getElementById("tabla-revancha");
    if (tabla) {
        document.getElementById("tabla-nombre-p1").innerText = savedUsername1;
        document.getElementById("tabla-score-p1").innerText = score.player1;
        document.getElementById("tabla-nombre-p2").innerText = savedUsername2;
        document.getElementById("tabla-score-p2").innerText = score.player2;
        if (score.player1 > 0 || score.player2 > 0) {
            tabla.classList.remove('d-none');
        }
    }
};

seleccion1.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", e => {
        const personajeSeleccionado = e.currentTarget.querySelector("img").title;
        cambiarSeleccion(seleccion1.querySelectorAll("button"), personajeSeleccionado, "btn-danger");
        personaje1 = personajeSeleccionado;
    });
});

seleccion2.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", e => {
        const personajeSeleccionado = e.currentTarget.querySelector("img").title;
        cambiarSeleccion(seleccion2.querySelectorAll("button"), personajeSeleccionado, "btn-primary");
        personaje2 = personajeSeleccionado;
    });
});

const ocultarSeleccion1 = () => {
    if (player1 && personaje1 !== "") {
        document.getElementById("jugador1").classList.add("d-none");
        document.getElementById("nombre_personaje1").innerText = personaje1;
    }
};

const ocultarSeleccion2 = () => {
    if (player2 && personaje2 !== "") {
        document.getElementById("jugador2").classList.add("d-none");
        document.getElementById("nombre_personaje2").innerText = personaje2;
    }
};

const mostrarSeleccion1 = () => {
    document.getElementById("jugador1").classList.remove("d-none");
    document.getElementById("username_py1").value = "";
    document.getElementById("username1").innerText = "Jugador 1";
    document.getElementById("img_personaje1").src = `./public/img/default.png`;
    document.getElementById("nombre_personaje1").innerText = "Selecciona";
};

const mostrarSeleccion2 = () => {
    document.getElementById("jugador2").classList.remove("d-none");
    document.getElementById("username_py2").value = "";
    document.getElementById("username2").innerText = "Jugador 2";
    document.getElementById("img_personaje2").src = `./public/img/default.png`;
    document.getElementById("nombre_personaje2").innerText = "Selecciona";
};

btn_py1.addEventListener("click", () => {
    let user_py1 = document.getElementById("username_py1").value;
    if (user_py1 === "" || personaje1 === "") {
        Swal.fire({ icon: 'error', title: 'Error', text: 'Debe ingresar un nombre y personaje para el jugador 1.' });
        return;
    }
    player1 = new Game(user_py1);
    document.getElementById("username1").innerText = user_py1;
    document.getElementById("img_personaje1").src = `./public/img/${personaje1}/base.png`;
    savedUsername1 = user_py1;
    savedPersonaje1 = personaje1;
    ocultarSeleccion1();
    batalla();
});

btn_py2.addEventListener("click", () => {
    let user_py2 = document.getElementById("username_py2").value;
    if (user_py2 === "" || personaje2 === "") {
        Swal.fire({ icon: 'error', title: 'Error', text: 'Debe ingresar un nombre y personaje para el jugador 2.' });
        return;
    }
    player2 = new Game(user_py2);
    document.getElementById("username2").innerText = user_py2;
    document.getElementById("img_personaje2").src = `./public/img/${personaje2}/base.png`;
    savedUsername2 = user_py2;
    savedPersonaje2 = personaje2;
    ocultarSeleccion2();
    batalla();
});

const revancha = () => {
    player1 = new Game(savedUsername1);
    player2 = new Game(savedUsername2);
    turno = 1;
    gameOver = false;
    document.getElementById("batalla").classList.remove("d-none");
    document.getElementById("seleccion_jugadores").classList.add("d-none");
    cambiarFondoAleatorio();
    actualizarTablaRevancha();
    actualizarBarras();
};

const resetearJuegoCompleto = () => {
    player1 = undefined;
    player2 = undefined;
    personaje1 = "";
    personaje2 = "";
    turno = 1;
    gameOver = false;
    savedUsername1 = "";
    savedUsername2 = "";
    savedPersonaje1 = "";
    savedPersonaje2 = "";
    score.player1 = 0;
    score.player2 = 0;
    document.getElementById("tabla-revancha").classList.add('d-none');
    document.getElementById("batalla").classList.add("d-none");
    document.getElementById("seleccion_jugadores").classList.remove("d-none");
    mostrarSeleccion1();
    mostrarSeleccion2();
    limpiarSelecciones(seleccion1.querySelectorAll("button"), "btn-danger");
    limpiarSelecciones(seleccion2.querySelectorAll("button"), "btn-primary");
};

const batalla = () => {
    if (player1 && player2 && personaje1 !== "" && personaje2 !== "") {
        document.getElementById("batalla").classList.remove("d-none");
        document.getElementById("seleccion_jugadores").classList.add("d-none");
        cambiarFondoAleatorio();
        actualizarBarras();
    }
};

const verificarGanador = (atacante, atacado) => {
    if (atacado.getVida() <= 0) {
        gameOver = true;
        document.getElementById("batalla").classList.add("d-none");
        if (atacante === player1) {
            score.player1++;
        } else if (atacante === player2) {
            score.player2++;
        }
        actualizarTablaRevancha();
        Swal.fire({
            icon: 'success',
            title: '¡Fin de la Batalla!',
            text: `${atacante.getNombre()} ha derrotado a ${atacado.getNombre()}. ¡Marcador: ${score.player1} - ${score.player2}!`,
            allowOutsideClick: false,
            allowEscapeKey: false,
            showCancelButton: true,
            confirmButtonText: 'Revancha',
            cancelButtonText: 'Reiniciar todo',
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
        }).then((result) => {
            if (result.isConfirmed) {
                revancha();
            } else if (result.dismiss === Swal.DismissReason.cancel) {
                resetearJuegoCompleto();
            }
        });
        return true;
    }
    return false;
};

const cambiarTurno = () => {
    if (gameOver) return;
    turno = turno === 1 ? 2 : 1;
};

const accionPermitida = jugador => {
    return !gameOver && ((turno === 1 && jugador === player1) || (turno === 2 && jugador === player2));
};

const actualizarBarras = () => {
    if (!player1 || !player2) return;
    const VIDA_MAX = 1000, ENERGIA_MAX = 1000, KI_MAX = 1000;
    document.getElementById("vida1").style.width = `${(player1.getVida() / VIDA_MAX) * 100}%`;
    document.getElementById("vida2").style.width = `${(player2.getVida() / VIDA_MAX) * 100}%`;
    document.getElementById("energia1").style.width = `${(player1.getEnergia() / ENERGIA_MAX) * 100}%`;
    document.getElementById("energia2").style.width = `${(player2.getEnergia() / ENERGIA_MAX) * 100}%`;
    document.getElementById("ki1").style.width = `${(player1.getKi() / KI_MAX) * 100}%`;
    document.getElementById("ki2").style.width = `${(player2.getKi() / KI_MAX) * 100}%`;
    document.getElementById("vida1").innerText = player1.getVida();
    document.getElementById("vida2").innerText = player2.getVida();
    document.getElementById("energia1").innerText = player1.getEnergia();
    document.getElementById("energia2").innerText = player2.getEnergia();
    document.getElementById("ki1").innerText = player1.getKi();
    document.getElementById("ki2").innerText = player2.getKi();
};

document.getElementById("btn_ak_basico1").addEventListener("click", () => {
    if (!accionPermitida(player1)) return;
    if (!player1.puedeAtkBasico()) {
        alertaRecursoInsuficiente(player1.getKi() < 200 ? 'Ki' : 'Energía');
        return;
    }
    alertaAtk(personaje1, "basico");
    player1.atk_basico(player2);
    actualizarBarras();
    if (!verificarGanador(player1, player2)) {
        cambiarTurno();
    }
});

document.getElementById("btn_ak_especial1").addEventListener("click", () => {
    if (!accionPermitida(player1)) return;
    if (!player1.puedeAtkEspecial()) {
        alertaRecursoInsuficiente(player1.getKi() < 500 ? 'Ki' : 'Energía');
        return;
    }
    alertaAtk(personaje1, "especial");
    player1.atk_especial(player2);
    actualizarBarras();
    if (!verificarGanador(player1, player2)) {
        cambiarTurno();
    }
});

document.getElementById("btn_cargar_ki1").addEventListener("click", () => {
    if (!accionPermitida(player1)) return;
    if (player1.cargarKi() === false) {
        Swal.fire({ icon: "info", title: "Carga no necesaria", text: `${player1.getNombre()} ya tiene el Ki y la Energía al 100%.`, showConfirmButton: false, timer: 1500 });
        return;
    }
    alertaAtk(personaje1, "ki");
    actualizarBarras();
    cambiarTurno();
});

document.getElementById("semilla1").addEventListener("click", () => {
    if (!accionPermitida(player1)) return;
    if (player1.getSemillas() <= 0) {
        Swal.fire({ icon: "warning", title: "Sin semillas del ermitaño", text: `${player1.getNombre()} ya no tiene más semillas.`, showConfirmButton: false, timer: 1500 });
        return;
    }
    if (!player1.necesitaSemilla()) {
        Swal.fire({ icon: "info", title: "Semilla no necesaria", text: `${player1.getNombre()} tiene Vida, Ki y Energía al 100%.`, showConfirmButton: false, timer: 1500 });
        return;
    }
    alertaAtk(personaje1, "semilla");
    player1.usarSemilla();
    actualizarBarras();
    cambiarTurno();
});

document.getElementById("btn_ak_basico2").addEventListener("click", () => {
    if (!accionPermitida(player2)) return;
    if (!player2.puedeAtkBasico()) {
        alertaRecursoInsuficiente(player2.getKi() < 200 ? 'Ki' : 'Energía');
        return;
    }
    alertaAtk(personaje2, "basico");
    player2.atk_basico(player1);
    actualizarBarras();
    if (!verificarGanador(player2, player1)) {
        cambiarTurno();
    }
});

document.getElementById("btn_ak_especial2").addEventListener("click", () => {
    if (!accionPermitida(player2)) return;
    if (!player2.puedeAtkEspecial()) {
        alertaRecursoInsuficiente(player2.getKi() < 500 ? 'Ki' : 'Energía');
        return;
    }
    alertaAtk(personaje2, "especial");
    player2.atk_especial(player1);
    actualizarBarras();
    if (!verificarGanador(player2, player1)) {
        cambiarTurno();
    }
});

document.getElementById("btn_cargar_ki2").addEventListener("click", () => {
    if (!accionPermitida(player2)) return;
    if (player2.cargarKi() === false) {
        Swal.fire({ icon: "info", title: "Carga no necesaria", text: `${player2.getNombre()} ya tiene el Ki y la Energía al 100%.`, showConfirmButton: false, timer: 1500 });
        return;
    }
    alertaAtk(personaje2, "ki");
    actualizarBarras();
    cambiarTurno();
});

document.getElementById("semilla2").addEventListener("click", () => {
    if (!accionPermitida(player2)) return;
    if (player2.getSemillas() <= 0) {
        Swal.fire({ icon: "warning", title: "Sin semillas del ermitaño", text: `${player2.getNombre()} ya no tiene más semillas.`, showConfirmButton: false, timer: 1500 });
        return;
    }
    if (!player2.necesitaSemilla()) {
        Swal.fire({ icon: "info", title: "Semilla no necesaria", text: `${player2.getNombre()} tiene Vida, Ki y Energía al 100%.`, showConfirmButton: false, timer: 1500 });
        return;
    }
    alertaAtk(personaje2, "semilla");
    player2.usarSemilla();
    actualizarBarras();
    cambiarTurno();
});

cambiarFondoAleatorio();