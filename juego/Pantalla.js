class Pantalla {

// pantalla inicial
  mostrarInicio(juego) {
    image(inicio, 0, 0, 800, 450);

    fill(255, 190, 60);
    textAlign(CENTER);
    textSize(42);
    stroke(0);
    strokeWeight(4);
    text("DONKEY KONG", 400, 145);

    fill(255);
    textSize(20);
    text("Ayuda a Donkey Kong a preparar su torta", 400, 205);

    juego.botonComenzar.dibujar();
    juego.botonCreditos.dibujar();
  }

// pantalla de instrucciones
  mostrarInstrucciones(juego) {
    background(45, 30, 20);

    fill(255, 190, 60);
    textSize(32);
    textAlign(CENTER);
    text("INSTRUCCIONES", 400, 90);

    fill(255);
    textSize(19);
    text("Presiona ESPACIO para saltar.", 400, 165);
    text("Esquiva los barriles como obstaculos.", 400, 205);
    text("Recolecta los ingredientes para la torta.", 400, 245);
    text("Tenes 3 vidas. No las pierdas.", 400, 285);

    juego.botonJugar.dibujar();
  }

// pantalla del minijuego
  mostrarMinijuego(juego) {
    juego.fondo.mostrar();

    for (let i = 0; i < juego.obstaculos.length; i++) {
      if (juego.obstaculos[i].activo) {
        juego.obstaculos[i].mostrar();
      }
    }

    for (let i = 0; i < juego.ingredientes.length; i++) {
      if (juego.ingredientes[i].activo) {
        juego.ingredientes[i].mostrar();
      }
    }

    juego.personaje.mostrar();

    fill(255);
    textAlign(LEFT);
    textSize(17);
    stroke(0);
    strokeWeight(2);

    text("Vidas: " + juego.vidas, 20, 30);
    text("Bananas: " + juego.bananas + " / " + juego.objetivoBananas, 20, 60);
    text("Azucar: " + juego.azucar + " / " + juego.objetivoAzucar, 20, 90);
    text("Leche: " + juego.leche + " / " + juego.objetivoLeche, 20, 120);
    text("Harina: " + juego.harina + " / " + juego.objetivoHarina, 20, 150);
    text("Huevos: " + juego.huevos + " / " + juego.objetivoHuevos, 20, 180);
  }

// pantalla de victoria
  mostrarVictoria(juego) {
    image(ganar, 0, 0, 800, 450);

    fill(255);
    textAlign(CENTER);
    textSize(40);
    stroke(0);
    strokeWeight(4);
    text("GANASTE", 400, 150);

    textSize(20);
    text("Conseguiste todos los ingredientes.", 400, 210);
    text("Ahora podes preparar la torta.", 400, 245);

    juego.botonReiniciar.dibujar();
    juego.botonCreditos.dibujar();
  }

// pantalla de derrota
  mostrarDerrota(juego) {
    image(perder, 0, 0, 800, 450);

    fill(255);
    textAlign(CENTER);
    textSize(40);
    stroke(0);
    strokeWeight(4);
    text("PERDISTE", 400, 150);

    textSize(20);
    text("No conseguiste todos los ingredientes.", 400, 210);

    juego.botonReiniciar.dibujar();
    juego.botonCreditos.dibujar();
  }

// pantalla de créditos
  mostrarCreditos(juego) {
    background(45, 30, 20);

    fill(255, 190, 60);
    textAlign(CENTER);
    textSize(32);
    text("CREDITOS", 400, 110);

    fill(255);
    textSize(18);
    text("Alumnos: Felipe Ituarte y Jorge Manuel Moyano", 400, 190);
    text("Comision: Cuatro (4)", 400, 225);
    text("Docente: Leonardo Garay", 400, 260);

    juego.botonVolver.dibujar();
  }
}
