class Juego {

  constructor() {
    this.pantallaActual = "pantallaInicio";

    this.personaje = new Personaje();
    this.fondo = new Fondo();
    this.pantallas = new Pantalla();

    this.botonComenzar = new Boton(180, 200, 460, 180, "COMENZAR");
    this.botonCreditos = new Boton(180, 255, 460, 180, "CREDITOS");
    this.botonJugar = new Boton(180, 250, 460, 180, "JUGAR");
    this.botonReiniciar = new Boton(180, 200, 460, 180, "REINICIAR");
    this.botonVolver = new Boton(180, 250, 460, 180, "VOLVER");

    this.obstaculos = [];
    this.ingredientes = [];

    this.vidas = 3;

    this.bananas = 0;
    this.azucar = 0;
    this.leche = 0;
    this.harina = 0;
    this.huevos = 0;

    this.objetivoBananas = 5;
    this.objetivoAzucar = 2;
    this.objetivoLeche = 3;
    this.objetivoHarina = 2;
    this.objetivoHuevos = 4;

    this.velocidad = 5;
    this.contador = 0;
  }

  iniciar() {
    this.personaje = new Personaje();
    this.fondo = new Fondo();

    this.obstaculos = [];
    this.ingredientes = [];

    this.vidas = 3;

    this.bananas = 0;
    this.azucar = 0;
    this.leche = 0;
    this.harina = 0;
    this.huevos = 0;

    this.contador = 0;
    this.velocidad = 5;

    this.pantallaActual = "pantallaMinijuego";
  }

  actualizar() {

    if (this.pantallaActual == "pantallaMinijuego") {

      this.contador++;

      this.fondo.actualizar(this.velocidad);
      this.personaje.actualizar();

// generar obstáculos
      if (this.contador % 100 == 0) {
        let tipo = random(["suelo", "aire"]);
        this.obstaculos.push(new Obstaculo(tipo));
      }

      // Generar ingredientes
      if (this.contador % 75 == 0) {
        this.ingredientes.push(new Ingrediente());
      }

      // Actualizar obstáculos
      for (let i = 0; i < this.obstaculos.length; i++) {
        let obstaculo = this.obstaculos[i];

        if (obstaculo.activo) {
          obstaculo.actualizar(this.velocidad);

          if (obstaculo.colisiona(this.personaje)) {
            this.vidas--;
            obstaculo.activo = false;
          }
          else if (obstaculo.x < -50) {
            obstaculo.activo = false;
          }
        }
      }

// actualizar ingredientes
      for (let i = 0; i < this.ingredientes.length; i++) {
        let ingrediente = this.ingredientes[i];

        if (ingrediente.activo) {
          ingrediente.actualizar(this.velocidad);

          if (ingrediente.colisiona(this.personaje)) {

            if (ingrediente.tipo == "banana") {
              this.bananas++;
            }
            else if (ingrediente.tipo == "azucar") {
              this.azucar++;
            }
            else if (ingrediente.tipo == "leche") {
              this.leche++;
            }
            else if (ingrediente.tipo == "harina") {
              this.harina++;
            }
            else if (ingrediente.tipo == "huevos") {
              this.huevos++;
            }

            ingrediente.activo = false;
          }
          else if (ingrediente.x < -50) {
            ingrediente.activo = false;
          }
        }
      }

// comprobar derrota
      if (this.vidas <= 0) {
        this.pantallaActual = "pantallaDerrota";
      }

// comprobar victoria
      else if (
        this.bananas >= this.objetivoBananas &&
        this.azucar >= this.objetivoAzucar &&
        this.leche >= this.objetivoLeche &&
        this.harina >= this.objetivoHarina &&
        this.huevos >= this.objetivoHuevos
      ) {
        this.pantallaActual = "pantallaVictoria";
      }
    }
  }

// mostrar la pantalla correspondiente
  mostrar() {

    if (this.pantallaActual == "pantallaInicio") {
      this.pantallas.mostrarInicio(this);
    }

    else if (this.pantallaActual == "pantallaInstrucciones") {
      this.pantallas.mostrarInstrucciones(this);
    }

    else if (this.pantallaActual == "pantallaMinijuego") {
      this.pantallas.mostrarMinijuego(this);
    }

    else if (this.pantallaActual == "pantallaVictoria") {
      this.pantallas.mostrarVictoria(this);
    }

    else if (this.pantallaActual == "pantallaDerrota") {
      this.pantallas.mostrarDerrota(this);
    }

    else if (this.pantallaActual == "pantallaCreditos") {
      this.pantallas.mostrarCreditos(this);
    }
  }

// detectar clics en los botones
  click(x, y) {

    if (this.pantallaActual == "pantallaInicio") {

      if (this.botonComenzar.botonPresionado(x, y)) {
        this.pantallaActual = "pantallaInstrucciones";
      }
      else if (this.botonCreditos.botonPresionado(x, y)) {
        this.pantallaActual = "pantallaCreditos";
      }
    }

    else if (this.pantallaActual == "pantallaInstrucciones") {

      if (this.botonJugar.botonPresionado(x, y)) {
        this.iniciar();
      }
    }

    else if (
      this.pantallaActual == "pantallaVictoria" ||
      this.pantallaActual == "pantallaDerrota"
    ) {

      if (this.botonReiniciar.botonPresionado(x, y)) {
        this.iniciar();
      }
      else if (this.botonCreditos.botonPresionado(x, y)) {
        this.pantallaActual = "pantallaCreditos";
      }
    }

    else if (this.pantallaActual == "pantallaCreditos") {

      if (this.botonVolver.botonPresionado(x, y)) {
        this.pantallaActual = "pantallaInicio";
      }
    }
  }
}
