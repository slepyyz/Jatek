export default class Targy {
    constructor(targyAdat) {
        this.id = targyAdat.id;
        this.nev = targyAdat.nev;
        this.tipus = targyAdat.tipus;
        this.sebzes = targyAdat.sebzes;
        this.leiras = targyAdat.leiras;
        this.kep = targyAdat.kep;
        this.x = Math.floor(Math.random() * 20);
        this.y = Math.floor(Math.random() * 15);
    }

    getHelyzet() {
        return { x: this.x, y: this.y };
    }

    getNev() {
        return this.nev;
    }

    getLeiras() {
        return this.leiras;
    }

    getKep() {
        return this.kep;
    }
}