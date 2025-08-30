import "./style.css";
import audioFile1 from "./audio1.mp3";
import audioFile2 from "./audio2.mp3";
import audioFile3 from "./audio3.mp3";
import audioFile4 from "./audio4.mp3";
import audioFile5 from "./audio5.mp3";
import audioFile6 from "./audio6.mp3";
import audioFile7 from "./audio7.mp3";
import audioFile8 from "./audio8.mp3";
import audioFile9 from "./audio9.mp3";

const btnNivel = document.querySelectorAll("nivel");
const btnDificultad = document.querySelectorAll("dificultad");
const btnFacil = document.getElementById("facil");
const btnMedio = document.getElementById("medio");
const btnDificil = document.getElementById("dificil");
const btnClasico = document.getElementById("clasico");
const btnAleatorio = document.getElementById("aleatorio");
const btn6 = document.querySelectorAll(".btn6");
const btn9 = document.querySelectorAll(".btn9");
const container = document.getElementById("btncontainer");

const color = [
  "verde",
  "rojo",
  "amarillo",
  "azul",
  "morado",
  "naranja",
  "marron",
  "rosado",
  "turquesa",
];

const audios = [
  new Audio(audioFile1),
  new Audio(audioFile2),
  new Audio(audioFile3),
  new Audio(audioFile4),
  new Audio(audioFile5),
  new Audio(audioFile6),
  new Audio(audioFile7),
  new Audio(audioFile8),
  new Audio(audioFile9),
];

let secuencia = [];
let detector = true;
let puntuacion = 0;
let ronda = 0;
let game = "clasico";

document.querySelectorAll(".nivel").forEach((btn) => {
  btn.addEventListener("click", (event) => {
    gameSettings(event.target.id);
  });
});

function gameSettings(id) {
  btnFacil.classList.remove("scale-125");
  btnMedio.classList.remove("scale-125");
  btnDificil.classList.remove("scale-125");
  btn6.forEach((btn) => {
    btn.classList.replace("btn", "hidden");
  });
  btn9.forEach((btn) => {
    btn.classList.replace("btn", "hidden");
  });

  container.classList.remove("md:grid-cols-3", "grid-cols-2", "grid-cols-3");
  if (id === "facil") {
    btnFacil.classList.add("scale-125");
    container.classList.add("grid-cols-2");
  } else if (id === "medio") {
    btnMedio.classList.add("scale-125");
    btn6.forEach((btn) => {
      btn.classList.replace("hidden", "btn");
    });
    container.classList.add("md:grid-cols-3", "grid-cols-2");
  } else {
    btnDificil.classList.add("scale-125");
    btn6.forEach((btn) => {
      btn.classList.replace("hidden", "btn");
    });
    btn9.forEach((btn) => {
      btn.classList.replace("hidden", "btn");
    });
    container.classList.add("grid-cols-3");
  }
}

document.querySelectorAll(".dificultad").forEach((btn) => {
  btn.addEventListener("click", (event) => {
    gameNivel(event.target.id);
  });
});

function gameNivel(id) {
  btnClasico.classList.remove("scale-125");
  btnAleatorio.classList.remove("scale-125");
  if (id === "clasico") {
    btnClasico.classList.add("scale-125");
    game = "clasico";
  } else {
    btnAleatorio.classList.add("scale-125");
    game = "aleatorio";
  }
}

function generarNumero(cantBotones) {
  return Math.floor(Math.random() * cantBotones);
}

function evaluar() {
  return new Promise((resolve) => {
    const handleClick = (event) => {
      if (event.target.matches(".btn")) {
        let btncolor = event.target.getAttribute("value");
        audios[btncolor].play();
        btncolor = Number(btncolor);
        container.removeEventListener("click", handleClick);
        resolve(btncolor);
      }
    };
    container.addEventListener("click", handleClick);
  });
}

function generarSecuenciaClasica(nivel) {
  secuencia.push(generarNumero(nivel));
  return secuencia;
}

function generarSecuenciaAleatoria(nivel, ronda) {
  secuencia = [];
  for (let i = ronda; i > 0; i -= 1) {
    secuencia.push(generarNumero(nivel));
  }
  console.log(secuencia);
  return secuencia;
}

async function comenzar(nivel, ronda) {
  if (game === "aleatorio") {
    generarSecuenciaAleatoria(nivel, ronda);
  } else {
    generarSecuenciaClasica(nivel);
  }
  await new Promise((r) => setTimeout(r, 1000));
  for (const element of secuencia) {
    await autoPress(color[element], element);
    await new Promise((r) => setTimeout(r, 200));
  }
  let comparador = 0;
  while (comparador < secuencia.length) {
    let btncolor = await evaluar();
    if (secuencia[comparador] === btncolor) {
      puntuacion += 1;
      document.getElementById(
        "puntuacion"
      ).innerHTML = `Puntuación: ${puntuacion}`;
      comparador += 1;
    } else {
      return (detector = false);
    }
  }
}

document.getElementById("iniciar").addEventListener("click", async () => {
  detector = true;
    secuencia = [];
    puntuacion = 0;
    ronda = 0;
    document.getElementById(
      "puntuacion"
    ).innerHTML = `Puntuación: ${puntuacion}`;
    const dificultad = document.querySelectorAll(".btn").length;
    while (detector === true) {
      ronda += 1;
      document.getElementById("ronda").innerHTML = `Ronda: ${ronda}`;
      await comenzar(dificultad, ronda);
    }
    const reiniciarListener = () => {
      document.removeEventListener("click", reiniciarListener);
    };
    document.getElementById("body").classList.add("bg-red-700");
    await new Promise((r) => setTimeout(r, 400));
    document.getElementById("body").classList.remove("bg-red-700");
    document.getElementById("ronda").innerHTML = `Lo sentimos`;
    await new Promise((r) => setTimeout(r, 1000));
    document.getElementById("ronda").innerHTML = `Has Perdido`;
    await new Promise((r) => setTimeout(r, 1000));
    document.getElementById("ronda").innerHTML = `Presione A`;
})

function autoPress(id, element) {
  return new Promise((resolve) => {
    const btn = document.getElementById(id);
    btn.classList.add("pressed");
    audios[element].play();

    setTimeout(() => {
      btn.classList.remove("pressed");
      resolve();
    }, 300);
  });
}