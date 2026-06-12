class Carro {
  constructor(marca) {
    this.marca = marca;
    this.velocidade = 0;
  }

  acelerar() {
    this.velocidade += 10;
  }
}
