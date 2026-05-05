# Szontagh Ágoston - Pokemon Game

## Leírás
Egy egyszerű HTML, CSS és JavaScript alapú játék, ahol a játékos egy Pokémont irányít egy rácsalapú játéktéren. A játékos tárgyakat gyűjthet és információkat tekinthet meg az információs panelről.

## Funkciók
- **Játékos mozgatása**: Nyílgombokkal irányítható
- **Tárgyak felvétele**: A játékos fel tudja venni az itemeket a pályán
- **Játékos információ**: Tab billentyűvel megnyitható az információs panel
- **Pokemon API integráció**: A játékos pokémon adatai a PokeAPI-ból származnak
- **Hátizsák rendszer**: A felvett tárgyak tárolása és megjelenítése
- **Rácsalapú pálya**: 20x15-ös játéktér

## Technológiák
- **HTML5** - Oldal szerkezete
- **CSS3** - Stílus és megjelenítés (Grid layout)
- **JavaScript (ES6 Modules)** - Játéklogika
- **PokeAPI** - Pokémon adatok

## Fájlok
- `index.html` - HTML struktúra
- `index.js` - Főprogram és inicializálás
- `Jatekter.js` - Játéktér osztály (rácsalapú pálya, tárgyak, mozgatás)
- `Jatekos.js` - Játékos osztály (koordináták, inventár, stats)
- `Targy.js` - Tárgy osztály (fegyverek, kellékek)
- `targyAdatok.js` - Tárgy adatok (anime fegyverek)
- `Services.js` - API hívások kezelése (PokeAPI)
- `Info.js` - Játékos információs panel
- `style.css` - Stíluskészlet

## Telepítés
1. Klónozd le vagy töltsd le a projektet
2. Nyiss meg egy webszervert (pl. Live Server VS Code kiterjesztésben)
3. Az `index.html` fájlt nyisd meg a böngészőben

## Vezérlés
- **Nyílgombok (↑ ↓ ← →)**: Játékos mozgatása
- **Tab**: Játékos információ panel megnyitása/bezárása
- **Tárgyra lépés**: Automatikusan felveszi az itemet

## Játék Szerkezet

### Jatekter (Játéktér)
- 20x15-ös rácsalapú pálya
- CSS Grid alapú megjelenítés
- Nyílgomb-kezelés
- Tárgy-felvétel ellenőrzése

### Jatekos (Játékos)
- Pokemon API adatokból inicializálódik
- Koordináta-alapú mozgatás
- Inventár-rendszer
- Stats: élet, pontok

### Targy (Tárgyak)
- Anime-inspirált fegyverek (Fate, Attack on Titan, stb.)
- Véletlenszerű pozíciók
- Képek és leírások

### Info (Információs Panel)
- Tab billentyűvel nyitható/zárható
- Játékos adatai (név, élet, pontok, pozíció)
- Hátizsák tartalma

## Szerzőség
Szontagh Ágoston - 2023