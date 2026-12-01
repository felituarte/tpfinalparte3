class Boton {
  constructor(x, y, ancho, alto, textoBoton) {
    this.x = x;
    this.y = y;
    this.ancho = ancho;
    this.alto = alto;
    this.textoBoton = textoBoton;
  }

  dibujar() {
    image(imagenBoton, this.x, this.y, this.ancho, this.alto);

    fill(255);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(17);
    text(this.textoBoton,
      this.x + this.ancho / 2,
      this.y + this.alto / 2);
  }
  botonPresionado(x, y) {
  return x > this.x + 135 && x < this.x + 325 &&
         y > this.y + 70 && y < this.y + 115;
}
}
