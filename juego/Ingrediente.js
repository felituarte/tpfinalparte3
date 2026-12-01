class Ingrediente {
  constructor() {
    this.x = 850;
    this.y = random(285, 335);
    this.tamaño = 45;
    this.activo = true;

    this.tipo = random([
      "banana",
      "azucar",
      "leche",
      "harina",
      "huevos"
    ]);

    if (this.tipo == "banana") {
      this.imagen = imagenBanana;
    }
    else if (this.tipo == "azucar") {
      this.imagen = imagenAzucar;
    }
    else if (this.tipo == "leche") {
      this.imagen = imagenLeche;
    }
    else if (this.tipo == "harina") {
      this.imagen = imagenHarina;
    }
    else if (this.tipo == "huevos") {
      this.imagen = imagenHuevos;
    }
  }

  actualizar(velocidad) {
    this.x -= velocidad;
  }

  mostrar() {
    imageMode(CENTER);
    image(this.imagen, this.x, this.y, this.tamaño, this.tamaño);
    imageMode(CORNER);
  }

  colisiona(personaje) {
    let distancia = dist(this.x, this.y, personaje.x, personaje.y);

    return distancia < personaje.radio + this.tamaño / 2;
  }
}
