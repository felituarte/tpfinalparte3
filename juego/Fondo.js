class Fondo {
  constructor() {
    this.movimientoSuelo = 0;
    this.movimientoFondo = 0;
  }

  actualizar(velocidad) {
    this.movimientoSuelo += velocidad;
    this.movimientoFondo += 1.5;

    if (this.movimientoSuelo >= 800) {
      this.movimientoSuelo = 0;
    }

    if (this.movimientoFondo >= 2064) {
      this.movimientoFondo = 0;
    }
  }

  mostrar() {
    // Fondo
    image(imagenFondo, -this.movimientoFondo, 0, 2064, 450);
    image(imagenFondo, 2064 - this.movimientoFondo, 0, 2064, 450);

    // Suelo
    image(imagenSuelo, -this.movimientoSuelo, 270, 800, 200);
    image(imagenSuelo, 800 - this.movimientoSuelo, 270, 800, 200);
  }
}
