import targyAdatok from "./targyAdatok.js";
import Targy from "./Targy.js";

export default class Jatekter {
    constructor(szelesseg, magassag, cellaMeret) {
        this.szelesseg = szelesseg;
        this.magassag = magassag;
        this.cellaMeret = cellaMeret;
        this.szuloElem = document.getElementById('play-area');
        this.jatekos = null;
        this.targyak = [];
        this.megjelenit();
        this.targyakLetrehozasa();
        this.billentyuzetKezelese();
    }

    megjelenit() {
        this.szuloElem.style.gridTemplateColumns = `repeat(${this.szelesseg}, ${this.cellaMeret}px)`;
        this.szuloElem.style.gridTemplateRows = `repeat(${this.magassag}, ${this.cellaMeret}px)`;
        
        let kod = '';
        
        for (let i = 0; i < this.szelesseg * this.magassag; i++) {
            kod += '<div class="grid-cell"></div>';
        }
        
        this.szuloElem.insertAdjacentHTML('beforeend', kod);
    }

    targyakLetrehozasa() {
        targyAdatok.forEach((adat) => {
            const targy = new Targy(adat);
            this.targyak.push(targy);
            this.targyMegjelenit(targy);
        });
    }

    targyMegjelenit(targy) {
        const { x, y } = targy.getHelyzet();
        const cellaSorszam = y * this.szelesseg + x;
        const cellak = this.szuloElem.querySelectorAll('.grid-cell');
        
        if (cellak[cellaSorszam]) {
            cellak[cellaSorszam].classList.add('targy');
            cellak[cellaSorszam].setAttribute('data-targy', targy.getNev());
            
            const img = document.createElement('img');
            img.src = targy.getKep();
            img.alt = targy.getNev();
            img.className = 'targy-kep';
            cellak[cellaSorszam].appendChild(img);
        }
    }

    setJatekos(jatekos) {
        this.jatekos = jatekos;
        this.jatekosHely();
    }

    jatekosHely() {
        if (!this.jatekos) return;
        
        const { x, y } = this.jatekos.getHelyzet();
        const cellaSorszam = y * this.szelesseg + x;
        const cellak = this.szuloElem.querySelectorAll('.grid-cell');
        
        cellak.forEach(cell => {
            cell.classList.remove('jatekos');
            if (!cell.classList.contains('targy')) {
                cell.innerHTML = '';
            }
        });
        
        if (cellak[cellaSorszam]) {
            cellak[cellaSorszam].classList.add('jatekos');
            const img = document.createElement('img');
            img.src = this.jatekos.getKep();
            img.alt = this.jatekos.getNev();
            cellak[cellaSorszam].appendChild(img);
        }
    }

    billentyuzetKezelese() {
        document.addEventListener('keydown', (e) => {
            if (!this.jatekos) return;
            
            const { x, y } = this.jatekos.getHelyzet();
            let ujX = x;
            let ujY = y;

            switch (e.key) {
                case 'ArrowUp':
                    ujY = Math.max(0, y - 1);
                    break;
                case 'ArrowDown':
                    ujY = Math.min(this.magassag - 1, y + 1);
                    break;
                case 'ArrowLeft':
                    ujX = Math.max(0, x - 1);
                    break;
                case 'ArrowRight':
                    ujX = Math.min(this.szelesseg - 1, x + 1);
                    break;
            }

            this.jatekos.setHelyzet(ujX, ujY);
            this.jatekosHely();
            this.targyFelveteleEllenorzese();
        });
    }

    targyFelveteleEllenorzese() {
        const { x, y } = this.jatekos.getHelyzet();
        
        for (let i = 0; i < this.targyak.length; i++) {
            const targy = this.targyak[i];
            const { x: tx, y: ty } = targy.getHelyzet();
            
            if (x === tx && y === ty) {
                this.jatekos.targyFelvetel(targy);
                this.targyak.splice(i, 1);
                
                // Távolítsd el a cellából
                const cellaSorszam = ty * this.szelesseg + tx;
                const cellak = this.szuloElem.querySelectorAll('.grid-cell');
                cellak[cellaSorszam].classList.remove('targy');
                cellak[cellaSorszam].removeAttribute('data-targy');
                break;
            }
        }
    }
}