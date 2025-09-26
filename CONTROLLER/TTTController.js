import TTTModel from "../MODEL/TTTModel.js";
import TTTView from "../VIEW/TTTView.js";
export default class TTTController {
    szElem
    TTTModel = {};
    lista = [];
    constructor() {
        this.TTTModel = new TTTModel();
        this.lista = [...this.TTTModel.getLista()];
        this.szElem.innerHTML ="";
        new TTTView(this.lista, this.szElem);
        this.esemenyKezelo();
    }
    esemenyKezelo(){
        window.addEventListener("kivalaszt",(event)=>{
            this.TTTModel.setAllapot(event.detail)
            this.lista = [...this.TTTModel.getLista()];
            this.szElem.innerHTML ="";
            new TTTView(this.lista,this.szElem)
        });
    }
}