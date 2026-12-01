class Personaje {

  constructor() {
    this.x = 120;
    this.y = 340;
    this.radio = 25;

    this.velocidadY = 0;
    this.gravedad = 0.8;
    this.suelo = 340;
    this.enSuelo = true;

    // Imagenes de salto
    this.imagenesSalto = [];

    for (let i = 0; i < 6; i++) {
      this.imagenesSalto[i] = loadImage("data/kongsaltando_" + i + ".png");
    }

    // Imagenes de caminata
    this.imagenesCaminando = [];

    for (let i = 0; i < 6; i++) {
      this.imagenesCaminando[i] = loadImage("data/kongcaminando_" + i + ".png");
    }

    this.frame = 0;
    this.contadorAnimacion = 0;
  }

  saltar() {
    if (this.enSuelo) {
      this.velocidadY = -14;
      this.enSuelo = false;
      this.frame = 0;
      this.contadorAnimacion = 0;
    }
  }

  actualizar() {
    this.y += this.velocidadY;
    this.velocidadY += this.gravedad;

    this.contadorAnimacion++;

    if (this.contadorAnimacion >= 5) {
      if (this.enSuelo) {
        this.frame = (this.frame + 1) % 6;
      }
      else if (this.frame < 5) {
        this.frame++;
      }

      this.contadorAnimacion = 0;
    }

 // volver al suelo
    if (this.y + this.radio >= 365) {
      this.y = this.suelo;
      this.velocidadY = 0;
      this.enSuelo = true;
    }
  }

  mostrar() {
    imageMode(CENTER);

    if (this.enSuelo) {
      image(this.imagenesCaminando[this.frame], this.x, this.y, 90, 90);
    }
    else {
      image(this.imagenesSalto[this.frame], this.x, this.y, 90, 90);
    }

    imageMode(CORNER);
  }
}
