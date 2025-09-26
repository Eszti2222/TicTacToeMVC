export default class TTTModel {
    lista = ["-", "-", "-", "-", "-", "-", "-", "-", "-"];
    allapot = "X";
    VegeVanE
    constructor() {
    }

    getLista() {
        return this.lista
    }
    getAllapot() {
        return this.allapot
    }

    getVege_van_e() {
        return this.VegeVanE
    }
    setAllapot() {
        if (this.allapot === 0) {
            this.lista[index] = "X";
            this.allapot = 0;
        } else {
            this.lista[index] = "O";
            this.allapot = 1;
        }
    }
}