class Obstaculo {
  constructor(tipo) {
    this.x = 850;
    this.tipo = tipo;
    this.activo = true;

    if (this.tipo == "suelo") {
      this.y = 340;
      this.ancho = 45;
      this.alto = 45;
    }
    else {
      this.y = 240;
      this.ancho = 65;
      this.alto = 30;
    }
  }

  actualizar(velocidad) {
    this.x -= velocidad;
  }

  mostrar() {
    imageMode(CENTER);

    if (this.tipo == "suelo") {
      image(imagenBarril, this.x, this.y, 100, 90);
    }
    else {
      image(imagenBarrilAire, this.x, this.y, 140, 100);
    }

    imageMode(CORNER);
  }

  colisiona(personaje) {
    let izquierdaPersonaje = personaje.x - personaje.radio;
    let derechaPersonaje = personaje.x + personaje.radio;
    let arribaPersonaje = personaje.y - personaje.radio;
    let abajoPersonaje = personaje.y + personaje.radio;

    let izquierdaObstaculo = this.x - this.ancho / 2;
    let derechaObstaculo = this.x + this.ancho / 2;
    let arribaObstaculo = this.y - this.alto / 2;
    let abajoObstaculo = this.y + this.alto / 2;

    return derechaPersonaje > izquierdaObstaculo &&
           izquierdaPersonaje < derechaObstaculo &&
           abajoPersonaje > arribaObstaculo &&
           arribaPersonaje < abajoObstaculo;
  }
}
