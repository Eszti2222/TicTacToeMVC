export default class TTTView {
    constructor() {
        this.megjelenit();
    }
    megjelenit() {
        megjelenit() {
            for (let index = 0; index < this.#allapotLista.length; index++) {
                new Elem(this.#allapotLista[index], index, this.szuloElem);
            }
        }

    }