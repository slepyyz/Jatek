export default class Jatekos {
    constructor(pokemonAdat) {
        this.nev = pokemonAdat.name;
        this.elet = pokemonAdat.stats[0].base_stat;
        this.kep = pokemonAdat.sprites.front_default;
        this.x = 0;
        this.y = 0;
        this.inventory = [];
        this.pont = 0;
    }

    targyFelvetel(targy) {
        this.inventory.push(targy);
        console.log(`${targy.nev} felvéve!`);
    }

    setHelyzet(x, y) {
        this.x = x;
        this.y = y;
        console.log(`Játékos helyzete: (${this.x}, ${this.y})`);
    }

    getNev() {
        return this.nev;
    }

    getPont() {
        return this.pont;
    }

    getElet() {
        return this.elet;
    }

    getKep() {
        return this.kep;
    }

    getHelyzet() {
        return { x: this.x, y: this.y };
    }

    getInventory() {
        return this.inventory;
    }
}