class Temperatura {
  constructor(celsius) {
    this.celsius = celsius;
  }

  paraFahrenheit() {
    return (this.celsius * 9 / 5) + 32;
  }
}
