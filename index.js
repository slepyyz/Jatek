import Jatekter from "./Jatekter.js";
import Services from "./Services.js";
import Jatekos from "./Jatekos.js";
import Info from "./Info.js";

let jatekter;
let jatekos;
let info;

function onPokemonLoaded(pokemon) {
    if (pokemon) {
        console.log('Pokemon betöltve:', pokemon);
        jatekos = new Jatekos(pokemon);
        console.log(`Játékos neve: ${jatekos.getNev()}`);
        jatekter.setJatekos(jatekos);
        info = new Info(jatekos);
    }
}

window.addEventListener('DOMContentLoaded', () => {
    jatekter = new Jatekter(20, 15, 40);
    
    const services = new Services();
    services.getPokemon('pikachu', onPokemonLoaded);
});