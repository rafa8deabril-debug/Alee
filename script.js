"use strict";

// EDITA AQUÍ las dedicatorias y el contenido de cada regalo.
const gifts = {
  letter: {
    kicker: "Regalo 1 · De Rafael para Alejandra.",
    icon: "✉",
    title: "Mi carta para ti",
    body: [
      "Alejandra, esta Navidad no será exactamente como me gustaría, porque hoy no podemos estar juntos. Aun así, no quería dejar pasar esta fecha sin regalarte algo que te haga sonreír.",
      "Ojalá pudiera darte esta sorpresa en persona. Mientras tanto, hice este pequeño rincón para que sepas que te tengo presente y que deseo que disfrutes una noche llena de paz, alegría y cariño.",
      "Espero que podamos seguir creando recuerdos que merezcan guardarse. ¡Feliz Navidad, Alejandra!",
      "Con mucho cariño, Rafael."
    ]
  },
  wishes: {
    kicker: "Regalo 2 · Tres deseos",
    icon: "✧",
    title: "Lo mejor para ti",
    body: [
      "Que encuentres tranquilidad incluso en los días difíciles.",
      "Que tengas muchas razones para sonreír, sueños por cumplir y personas que te acompañen.",
      "Que el próximo año nos regale oportunidades para compartir más momentos bonitos."
    ]
  },
  hug: {
    kicker: "Regalo 3 · Un último detalle",
    icon: "♡",
    title: "Un abrazo a distancia",
    body: [
      "Si pudiera enviarte un abrazo dentro de un regalo, elegiría uno de esos que hacen que el día se sienta un poquito más cálido.",
      "Por ahora, te dejo estas palabras y esta pequeña Navidad digital. No importa desde dónde la estés viendo: deseo que pases una noche muy bonita.",
      "Feliz Navidad de parte de Rafael."
    ]
  }
};

const $ = id => document.getElementById(id);
const audio = $("bgMusic");
const musicButton = $("musicToggle");
const dialog = $("giftDialog");
const order = Object.keys(gifts);
let currentGift = "letter";

function updateMusic(isPlaying) {
  musicButton.setAttribute("aria-pressed", String(isPlaying));
  $("musicIcon").textContent = isPlaying ? "Ⅱ" : "♪";
  $("musicLabel").textContent = isPlaying ? "Pausar" : "Música";
}
async function playMusic() {
  try {
    audio.volume = 0.55;
    await audio.play();
    updateMusic(true);
  } catch (error) {
    updateMusic(false);
    $("musicLabel").textContent = "Activar música";
  }
}
musicButton.addEventListener("click", () => {
  if (audio.paused) playMusic();
  else { audio.pause(); updateMusic(false); }
});
audio.addEventListener("pause", () => updateMusic(false));
audio.addEventListener("play", () => updateMusic(true));

function openGift(key) {
  currentGift = key;
  const gift = gifts[key];
  $("dialogKicker").textContent = gift.kicker;
  $("dialogIcon").textContent = gift.icon;
  $("dialogTitle").textContent = gift.title;
  $("dialogBody").replaceChildren(...gift.body.map(message => {
    const p = document.createElement("p"); p.textContent = message; return p;
  }));
  $("nextGift").textContent = order.indexOf(key) === order.length - 1 ? "Cerrar regalo" : "Siguiente regalo →";
  if (!dialog.open) dialog.showModal();
}
$("start").addEventListener("click", () => { openGift("letter"); if (audio.paused) playMusic(); });
document.querySelectorAll("[data-gift]").forEach(button => button.addEventListener("click", () => openGift(button.dataset.gift)));
$("closeGift").addEventListener("click", () => dialog.close());
$("nextGift").addEventListener("click", () => {
  const index = order.indexOf(currentGift);
  index === order.length - 1 ? dialog.close() : openGift(order[index + 1]);
});
dialog.addEventListener("click", event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
});

// Cuenta regresiva para Navidad en Perú (UTC-5).
const target = new Date("2026-12-25T00:00:00-05:00").getTime();
function updateClock() {
  const remaining = Math.max(0, target - Date.now());
  const s = Math.floor(remaining / 1000);
  const values = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
  ["days", "hours", "minutes", "seconds"].forEach((id, index) => { $(id).textContent = String(values[index]).padStart(2,"0"); });
  if (!remaining) $("count-title").textContent = "¡Feliz Navidad, Alejandra!";
}
updateClock();
setInterval(updateClock,1000);

// Nieve y luces decorativas.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (let i = 0; i < 40; i++) {
    const flake = document.createElement("span");
    flake.className = "flake";
    flake.textContent = i % 4 === 0 ? "✧" : "•";
    flake.style.left = Math.random() * 100 + "%";
    flake.style.setProperty("--size", (5 + Math.random() * 9) + "px");
    flake.style.setProperty("--speed", (11 + Math.random() * 15) + "s");
    flake.style.setProperty("--delay", "-" + Math.random() * 22 + "s");
    flake.style.setProperty("--opacity", .18 + Math.random() * .5);
    flake.style.setProperty("--drift", (Math.random() * 100 - 50) + "px");
    $("snow").append(flake);
  }
}
const ornamentPositions = [[50,12],[44,22],[58,24],[36,35],[52,33],[64,38],[30,49],[42,46],[57,47],[70,51],[23,64],[35,59],[50,62],[64,60],[78,64],[19,77],[31,78],[43,73],[57,75],[69,77],[82,78],[15,84],[50,83],[84,84]];
ornamentPositions.forEach(([x,y],i) => {
  const dot = document.createElement("span"); dot.className = "ornament";
  dot.style.left = x + "%"; dot.style.top = y + "%";
  dot.style.setProperty("--s",(i % 3 === 0 ? 11 : 7) + "px");
  dot.style.setProperty("--c",["#f5d28b","#cb7972","#ffe2a2","#d0a459"][i % 4]);
  dot.style.setProperty("--d", (i % 7) * .2 + "s");
  $("ornaments").append(dot);
});

// Coloca foto1.jpg, foto2.jpg y foto3.jpg en assets/ para completar el álbum.
document.querySelectorAll("[data-photo]").forEach((frame,index) => {
  const img = new Image();
  img.alt = "Recuerdo " + (index + 1) + " de Alejandra y Rafael";
  img.onload = () => frame.replaceChildren(img);
  img.onerror = () => {}; // Se conserva el espacio decorativo si falta la imagen.
  img.src = frame.dataset.photo;
});

const wishStar = $("wishStar");
const messages = [
  "Que tu deseo encuentre su camino.",
  "Que el próximo año te sorprenda con cosas bonitas.",
  "Que nunca te falten motivos para sonreír.",
  "Que esta Navidad te regale paz y alegría."
];
let wishIndex = 0;
wishStar.addEventListener("click", () => {
  if (wishStar.getAttribute("aria-pressed") === "true") return;
  wishStar.setAttribute("aria-pressed", "true");
  $("wishMessage").textContent = messages[wishIndex++ % messages.length];
  $("anotherWish").hidden = false;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const rect = wishStar.getBoundingClientRect();
  for (let i = 0; i < 24; i++) {
    const particle = document.createElement("span");
    const angle = i * Math.PI * 2 / 24, distance = 40 + Math.random() * 120;
    particle.textContent = "✦"; particle.className = "burst";
    particle.style.left = rect.left + rect.width/2 + "px";
    particle.style.top = rect.top + rect.height/2 + "px";
    particle.style.setProperty("--x",Math.cos(angle) * distance + "px");
    particle.style.setProperty("--y",Math.sin(angle) * distance + "px");
    particle.style.setProperty("--r",Math.random() * 360 + "deg");
    particle.style.setProperty("--c",["#ffedaa","#fff","#d2a272"][i%3]);
    document.body.append(particle);
    setTimeout(() => particle.remove(),1100);
  }
});
$("anotherWish").addEventListener("click", () => {
  wishStar.setAttribute("aria-pressed","false");
  $("wishMessage").textContent = "Piensa en otro deseo bonito.";
  $("anotherWish").hidden = true;
  wishStar.focus();
});
