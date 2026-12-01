//https://youtu.be/VpOaTGDLUMA

let juego;
let fuente;
let imagenBoton;

let imagenAzucar;
let imagenBanana;
let imagenHarina;
let imagenHuevos;
let imagenLeche;

let imagenSuelo;
let imagenFondo;

let imagenBarril;
let imagenBarrilAire;

let inicio;
let ganar;
let perder;
let musicaFondo;

let musicaIniciada = false;

function preload() {
  fuente = loadFont("data/AdLib-18.ttf");
  imagenBoton = loadImage("data/botonmadera.png");

  musicaFondo = loadSound("data/musicafondo.mp3");

  imagenAzucar = loadImage("data/azucar.png");
  imagenBanana = loadImage("data/banana.png");
  imagenHarina = loadImage("data/harina.png");
  imagenHuevos = loadImage("data/huevos.png");
  imagenLeche = loadImage("data/leche.png");

  imagenSuelo = loadImage("data/sueloselva.png");
  imagenFondo = loadImage("data/fondoselva.jpg");

  imagenBarril = loadImage("data/suelobarril.png");
  imagenBarrilAire = loadImage("data/airebarril.png");

  inicio = loadImage("data/inicio.jpeg");
  ganar = loadImage("data/ganar.jpg");
  perder = loadImage("data/perder.jpg");
}

function setup() {
  createCanvas(800, 450);
  textFont(fuente);
  juego = new Juego();
}

function draw() {
  juego.mostrar();
  juego.actualizar();
}

// Barra espaciadora para saltar
function keyPressed() {
  if (key == " " && juego.pantallaActual == "pantallaMinijuego") {
    juego.personaje.saltar();
  }
}

function mousePressed() {
  juego.click(mouseX, mouseY);

  if (!musicaIniciada) {
    musicaFondo.play();
    musicaIniciada = true;
  }
}
