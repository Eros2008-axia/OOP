//RETTANGOLO.JS

class Rettangolo {
    constructor(base, altezza, colore) {
        this.base = base;
        this.altezza = altezza;
        this.colore = colore;
    }
    calcolaArea() {
        const area = this.base * this.altezza;
        return area;
    }
    calcolaPerimetro() {
        const perimetro = 2 * (this.base + this.altezza);
        return perimetro;
    }
    toString() {
        const descrizione = "Rettangolo\n" +
            "base: " + this.base + "\n" +
            "altezza: " + this.altezza + "\n" +
            "colore: " + this.colore + "\n" +
            "area: " + this.calcolaArea() + "\n" +
            "perimetro: " + this.calcolaPerimetro();
        return descrizione;
    }
}

const rect1 = new Rettangolo(30, 20, 'rosso');

console.log(rect1.calcolaArea());
console.log(rect1.calcolaPerimetro());
console.log(rect1.toString());


