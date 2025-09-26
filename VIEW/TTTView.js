import TTTElemView from "./TTTElemView.js";

export default class TTTView {
    #allapotLista=[]
    szuloElem = "";
    constructor(lista, szuloElem) {
        this.#allapotLista=lista;
        this.szuloElem=szuloElem
        this.megjelenit();
    }
    megjelenit() {
            for (let index = 0; index < this.#allapotLista.length; index++) {
                new TTTElemView(this.#allapotLista[index], index, this.szuloElem);
            }
       

    }
}