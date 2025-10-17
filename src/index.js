import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../public/css/main.css';
import Game from './game.js';
import Swal from 'sweetalert2';

let victoriasJ1 = 0;
let victoriasJ2 = 0;
let fondoActual = 0;

const fondos = [
  "url('./public/img/fondos/fondo1.jpeg')",
  "url('./public/img/fondos/fondo2.png')",
  "url('./public/img/fondos/fondo3.jpg')",
  "url('./public/img/fondos/fondo4.jpg')",
  "url('./public/img/fondos/fondo5.jpg')"
];

let player1;
let player2;
let personaje1 = "";
let personaje2 = "";
let turno = 1;

let btn_py1 = document.getElementById("btn_py1");
let btn_py2 = document.getElementById("btn_py2");
let seleccion1 = document.getElementById("seleccion_personaje1");
let seleccion2 = document.getElementById("seleccion_personaje2");


// --- Acciones y animaciones de cada personaje ---
const accionesPersonaje = {
  "Goku": {
    basico: {
      msj: "¡Goku lanza un poderoso puño!",
      img: "Goku/basico.png"
    },
    especial: {
      msj: "¡Kamehamehaaaaa!",
      img: "Goku/especial.png"
    },
    semilla: {
      msj: "¡Goku se recupera con una semilla del ermitaño!",
      img: "Goku/curar.png"
    },
    ki: {
      msj: "¡Goku carga su energía!",
      img: "Goku/energia.png"
    }
  },

  "Veguetta": {
    basico: {
      msj: "¡Veguita ataca con velocidad brutal!",
      img: "Veguetta/basico.png"
    },
    especial: {
      msj: "¡Final Flash devastador!",
      img: "Veguetta/especial.png"
    },
    semilla: {
      msj: "¡Veguita usa una semilla del ermitaño!",
      img: "Veguetta/curacion.png"
    },
    ki: {
      msj: "¡Veguita concentra su ki!",
      img: "Veguetta/energia.png"
    }
  },

  "Trunks": {
    basico: {
      msj: "¡Trunks corta el aire con su espada!",
      img: "Trunks/basico.png"
    },
    especial: {
      msj: "¡Ataque ardiente de Trunks!",
      img: "Trunks/especial.png"
    },
    semilla: {
      msj: "¡Trunks se cura rápidamente!",
      img: "Trunks/curar.png"
    },
    ki: {
      msj: "¡Trunks eleva su poder!",
      img: "Trunks/energia.png"
    }
  },

  "Gohan": {
    basico: {
      msj: "¡Gohan ataca con un golpe veloz!",
      img: "Gohan/basico.png"
    },
    especial: {
      msj: "¡Gohan libera su poder oculto!",
      img: "Gohan/especial.png"
    },
    semilla: {
      msj: "¡Gohan se cura y recupera energía!",
      img: "Gohan/curar.png"
    },
    ki: {
      msj: "¡Gohan concentra su ki!",
      img: "Gohan/energia.png"
    }
  },

  "Pikoro": {
    basico: {
      msj: "¡Pikoro lanza una ráfaga de golpes!",
      img: "Pikoro/basico.png"
    },
    especial: {
      msj: "¡Makankosappo!",
      img: "Pikoro/especial.png"
    },
    semilla: {
      msj: "¡Pikoro regenera su cuerpo!",
      img: "Pikoro/curar.png"
    },
    ki: {
      msj: "¡Pikoro acumula energía demoníaca!",
      img: "Pikoro/energia.png"
    }
  },

  "Gogueta": {
    basico: {
      msj: "¡Gogueta golpea con una patada feroz!",
      img: "Gogueta/basico.png"
    },
    especial: {
      msj: "¡Big Bang Kamehameha!",
      img: "Gogueta/especial.png"
    },
    semilla: {
      msj: "¡Gogueta se cura rápidamente!",
      img: "Gogueta/curar.png"
    },
    ki: {
      msj: "¡Gogueta concentra su energía divina!",
      img: "Gogueta/energia.png"
    }
  },

  "Cell": {
    basico: {
      msj: "¡Cell lanza un ataque básico mortal!",
      img: "Cell/basico.png"
    },
    especial: {
      msj: "¡Kamehameha Solar!",
      img: "Cell/especial.png"
    },
    semilla: {
      msj: "¡Cell se regenera por completo!",
      img: "Cell/curar.png"
    },
    ki: {
      msj: "¡Cell acumula energía!",
      img: "Cell/energia.png"
    }
  },

  "Veguito": {
    basico: {
      msj: "¡Veguito ataca con su fuerza fusionada!",
      img: "Veguito/basico.png"
    },
    especial: {
      msj: "¡Espada espiritual brillante!",
      img: "Veguito/especial.png"
    },
    semilla: {
      msj: "¡Veguito se recupera del combate!",
      img: "Veguito/curar.png"
    },
    ki: {
      msj: "¡Veguito carga su poder infinito!",
      img: "Veguito/energia.png"
    }
  },
  "Majin": {
    basico: {
      msj: "¡Majin ataca con su fuerza fusionada!",
      img: "Majin/basico.png"
    },
    especial: {
      msj: "¡espiritual brillante!",
      img: "Majin/especial.png"
    },
    semilla: {
      msj: "¡Majin se recupera del combate!",
      img: "Majin/curar.png"
    },
    ki: {
      msj: "¡Majin carga su poder infinito!",
      img: "Majin/energia.png"
    }
  },
  "Bills": {
    basico: {
      msj: "¡Bills ataca con su fuerza fusionada!",
      img: "Bills/basico.png"
    },
    especial: {
      msj: "¡espiritual brillante!",
      img: "Bills/especial.png"
    },
    semilla: {
      msj: "¡Bills se recupera del combate!",
      img: "Bills/curar.png"
    },
    ki: {
      msj: "¡Bills carga su poder infinito!",
      img: "Bills/energia.png"
    }
  }
};


const alertaAtk = (personaje, accion) => {
  const nombre = personaje.charAt(0).toUpperCase() + personaje.slice(1).toLowerCase();

  let timerInterval;
  Swal.fire({
    title: accionesPersonaje[nombre][accion].msj,
    imageUrl: `./public/img/${accionesPersonaje[nombre][accion].img}`,
    imageWidth: 200,
    imageHeight: 200,
    showCancelButton: false,
    showConfirmButton: false,
    background: "none",
    html: "<b></b>",
    backdrop: "rgba(36, 37, 34, 1)",
    timer: 2000,
    willClose: () => clearInterval(timerInterval)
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

seleccion1.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", e => {
    cambiarSeleccion(seleccion1.querySelectorAll("button"), e.target.title, "btn-danger");
    personaje1 = e.target.title;
  });
});

seleccion2.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", e => {
    cambiarSeleccion(seleccion2.querySelectorAll("button"), e.target.title, "btn-primary");
    personaje2 = e.target.title;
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

btn_py1.addEventListener("click", () => {
  let user_py1 = document.getElementById("username_py1").value;
  if (user_py1 === "" || personaje1 === "") {
    Swal.fire({ icon: 'error', title: 'Error', text: 'Debe ingresar un nombre y personaje para el jugador 1.' });
    return;
  }
  player1 = new Game(user_py1);
  document.getElementById("username1").innerText = user_py1;
  document.getElementById("img_personaje1").src = `./public/img/${personaje1}/base.png`;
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
  ocultarSeleccion2();
  batalla();
});

const batalla = () => {
  if (player1 && player2 && personaje1 !== "" && personaje2 !== "") {
    document.getElementById("batalla").classList.remove("d-none");
    document.getElementById("seleccion_jugadores").classList.add("d-none");
    //Swal.fire({ icon: "info", title: `Empieza el turno de ${player1.getNombre()}`, timer: 1200, showConfirmButton: false });
  }
};

const cambiarTurno = () => {
  turno = turno === 1 ? 2 : 1;
  const actual = turno === 1 ? player1 : player2;
 // Swal.fire({ icon: "info", title: `Turno de ${actual.getNombre()}`, showConfirmButton: false, timer: 1000 });
};

const accionPermitida = jugador => {
  return (turno === 1 && jugador === player1) || (turno === 2 && jugador === player2);
};

const actualizarBarras = () => {
  // VIDA
  document.getElementById("vida1").style.width = `${player1.getVida() / 10}%`;
  document.getElementById("vida1").innerText = `${player1.getVida()}`;
  document.getElementById("vida1").setAttribute("aria-valuenow", player1.getVida()/10);

  document.getElementById("vida2").style.width = `${player2.getVida() / 10}%`;
  document.getElementById("vida2").innerText = `${player2.getVida()}`;
  document.getElementById("vida2").setAttribute("aria-valuenow", player2.getVida()/10);

  // ENERGÍA
  document.getElementById("energia1").style.width = `${player1.getEnergia() / 10}%`;
  document.getElementById("energia1").innerText = `${player1.getEnergia()}`;
  document.getElementById("energia1").setAttribute("aria-valuenow", player1.getEnergia()/10);

  document.getElementById("energia2").style.width = `${player2.getEnergia() / 10}%`;
  document.getElementById("energia2").innerText = `${player2.getEnergia()}`;
  document.getElementById("energia2").setAttribute("aria-valuenow", player2.getEnergia()/10);

  // KI
  document.getElementById("ki1").style.width = `${player1.getKi() / 10}%`;
  document.getElementById("ki1").innerText = `${player1.getKi()}`;
  document.getElementById("ki1").setAttribute("aria-valuenow", player1.getKi()/10);

  document.getElementById("ki2").style.width = `${player2.getKi() / 10}%`;
  document.getElementById("ki2").innerText = `${player2.getKi()}`;
  document.getElementById("ki2").setAttribute("aria-valuenow", player2.getKi()/10);
};

const verificarGameOver = () => {
  if (player1.getVida() <= 0 || player2.getVida() <= 0) {
    const ganador =
      player1.getVida() <= 0 ? player2.getNombre() : player1.getNombre();

    // Actualizar contador de victorias
    if (ganador === player1.getNombre()) victoriasJ1++;
    else victoriasJ2++;

    Swal.fire({
      title: "💀 GAME OVER 💀",
      text: `${ganador} ha ganado la batalla`,
      imageUrl: "./public/img/gameover.jpg",
      imageWidth: 400,
      imageHeight: 300,
      showCancelButton: true,
      confirmButtonText: "🔁 Revancha",
      cancelButtonText: "🏳️ Rendirse",
      background: "#000",
      color: "#fff",
      backdrop: `rgba(255, 0, 0, 0.6)`
    }).then((result) => {
      if (result.isConfirmed) {
        iniciarRevancha(); // ✅ ahora usa esta función
      } else if (result.dismiss !== Swal.DismissReason.timer) {
        location.reload();
      }
    });
  }
};

const iniciarRevancha = () => {
  // Cambiar fondo dinámicamente
  fondoActual = (fondoActual + 1) % fondos.length;
  document.body.style.backgroundImage = fondos[fondoActual];
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";

  // Reiniciar jugadores manteniendo nombres
  player1 = new Game(player1.getNombre());
  player2 = new Game(player2.getNombre());
  turno = 1;

  // Actualizar imágenes base
  document.getElementById("img_personaje1").src = `./public/img/${personaje1}/base.png`;
  document.getElementById("img_personaje2").src = `./public/img/${personaje2}/base.png`;

  actualizarBarras();

  Swal.fire({
    icon: "info",
    title: "¡Nueva revancha iniciada!",
    html: `
      <b>${player1.getNombre()}</b>: ${victoriasJ1} victorias<br>
      <b>${player2.getNombre()}</b>: ${victoriasJ2} victorias
    `,
    timer: 2500,
    showConfirmButton: false,
    background: "#111",
    color: "#fff"
  });
};




// Jugador 1
document.getElementById("btn_ak_basico1").addEventListener("click", () => {
    if (!accionPermitida(player1)) return;

    // Solo mostrar advertencia si no hay recursos
    if (!player1.tieneRecursosBasico()) return;

    alertaAtk(personaje1, "basico");
    player1.atk_basico(player2);
    actualizarBarras();
    verificarGameOver();
    cambiarTurno();
});

// Jugador 2
document.getElementById("btn_ak_basico2").addEventListener("click", () => {
    if (!accionPermitida(player2)) return;

    if (!player2.tieneRecursosBasico()) return;

    alertaAtk(personaje2, "basico");
    player2.atk_basico(player1);
    actualizarBarras();
    verificarGameOver();
    cambiarTurno();
});

// -------------------- ATAQUE ESPECIAL --------------------

// Jugador 1
document.getElementById("btn_ak_especial1").addEventListener("click", () => {
    if (!accionPermitida(player1)) return;

    if (!player1.tieneRecursosEspecial()) return;

    alertaAtk(personaje1, "especial");
    player1.atk_especial(player2);
    actualizarBarras();
    verificarGameOver();
    cambiarTurno();
});

// Jugador 2
document.getElementById("btn_ak_especial2").addEventListener("click", () => {
    if (!accionPermitida(player2)) return;

    if (!player2.tieneRecursosEspecial()) return;

    alertaAtk(personaje2, "especial");
    player2.atk_especial(player1);
    actualizarBarras();
    verificarGameOver();
    cambiarTurno();
});


// Cargar Ki jugador 1
document.getElementById("btn_cargar_ki1").addEventListener("click", () => {
    if (!accionPermitida(player1)) return;

    if (player1.estaAlMaximoKi()) {
        Swal.fire({
            icon: "info",
            title: "¡Estadísticas al máximo!",
            text: "No puedes cargar más ki o energía."
        });
        return;
    }

    alertaAtk(personaje1, "ki");
    player1.cargarKi();
    actualizarBarras();
    verificarGameOver();
    cambiarTurno();
});

// Cargar Ki jugador 2
document.getElementById("btn_cargar_ki2").addEventListener("click", () => {
    if (!accionPermitida(player2)) return;

    if (player2.estaAlMaximoKi()) {
        Swal.fire({
            icon: "info",
            title: "¡Estadísticas al máximo!",
            text: "No puedes cargar más ki o energía."
        });
        return;
    }

    alertaAtk(personaje2, "ki");
    player2.cargarKi();
    actualizarBarras();
    verificarGameOver();
    cambiarTurno();
});

// Usar semilla jugador 1
document.getElementById("semilla1").addEventListener("click", () => {
    if (!accionPermitida(player1)) return;

    if (player1.estaAlMaximoSemilla()) {
        Swal.fire({
            icon: "info",
            title: "¡Estadísticas al máximo!",
            text: "No puedes usar una semilla porque ya estás al 100%."
        });
        return;
    }

    alertaAtk(personaje1, "semilla");
    player1.usarSemilla();
    actualizarBarras();
    verificarGameOver();
    cambiarTurno();
});

// Usar semilla jugador 2
document.getElementById("semilla2").addEventListener("click", () => {
    if (!accionPermitida(player2)) return;

    if (player2.estaAlMaximoSemilla()) {
        Swal.fire({
            icon: "info",
            title: "¡Estadísticas al máximo!",
            text: "No puedes usar una semilla porque ya estás al 100%."
        });
        return;
    }

    alertaAtk(personaje2, "semilla");
    player2.usarSemilla();
    actualizarBarras();
    verificarGameOver();
    cambiarTurno();
});

