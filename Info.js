export default class Info {
    constructor(jatekos) {
        this.jatekos = jatekos;
        this.panel = document.getElementById("player-info-panel");
        this.infoContent = document.getElementById("info-content");
        this.billentyuzetKezelese();
    }

    billentyuzetKezelese() {
        document.addEventListener("keydown", (e) => {
            if (e.key === "Tab") {
                e.preventDefault();
                this.togglePanel();
            }
        });
    }

    togglePanel() {
        this.panel.classList.toggle("hidden");
        if (!this.panel.classList.contains("hidden")) {
            this.megjelenit();
        }
    }

    megjelenit() {
        let kod = `<div class="info-section">
        <h3>Játékos Adatai</h3>
        <p><strong>Név:</strong> ${this.jatekos.getNev()}</p>
        <p><strong>Élet:</strong> ${this.jatekos.getElet()}</p>
        <p><strong>Pontok:</strong> ${this.jatekos.getPont()}</p>
        <p><strong>Helyzet:</strong> (${this.jatekos.getHelyzet().x}, ${this.jatekos.getHelyzet().y})</p>
        </div>
        <div class="info-section">
        <h3>Hátizsák</h3>`;

        const inventory = this.jatekos.getInventory();
        if (inventory.length === 0) {
            kod += `<p>Üres hátizsák</p>`;
        } else {
            kod += `<ul>`;
            inventory.forEach((item) => {
                kod += `<li>${item.nev}</li>`;
            });
            kod += `</ul>`;
        }
        kod += `</div>`;

        this.infoContent.innerHTML = kod;
    }
}
