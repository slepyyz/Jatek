export default class Services {

    getPokemon(pokemonName, callback) {
        return fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase()}`)
            .then((res) => res.json())
            .then((adat) => {
                console.log(adat);
                callback(adat);
                return adat;
            })
            .catch((error) => console.error('Hiba:', error));
    }
}