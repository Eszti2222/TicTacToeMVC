export default class TTTElemView {
    constructor(adat, index, szuloElem) {
        this.adat = adat;
        this.index = index;
        this.megjelenit();
        this.elem = document.querySelector(".elem");
        this.esemenyKezelo();
    }

    megjelenit() {
        let html = `
                <div class="elem">${this.adat}</div>
        `;
        this.szuloElem.insertAdjacentHTMl("beforeend",html);
    }
    esemenyKezelo() {
        this.elem.addEventListener("kattintas", () => {
            if (this.adat ===" ") {
                const e = new CustomEvent("kivalaszt", { detail: this.index });
                window.dispatchEvent(e);
            }
        });
    }

}