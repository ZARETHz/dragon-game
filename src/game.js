import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Swal from "sweetalert2";


class Game {
    #username;
    #vida;
    #energia;
    #ki;
    #semillas;

    constructor(username) {
        this.#username = username;
        this.#vida = 1000;
        this.#energia = 1000;
        this.#ki = 1000;
        this.#semillas = 3;
    }

    puedeAtkBasico() {
        return this.#energia >= 150 && this.#ki >= 200;
    }

    puedeAtkEspecial() {
        return this.#energia >= 300 && this.#ki >= 500;
    }
    
    necesitaSemilla() {
        return this.#vida < 1000 || this.#energia < 1000 || this.#ki < 1000;
    }

    mostrar_stats() {
        console.log(`${this.#username} => Vida: ${this.#vida}, Energía: ${this.#energia}, Ki: ${this.#ki}, Semillas: ${this.#semillas}`);
    }

    decremento_vida() {
        this.#vida = this.#vida - 175 >= 0 ? this.#vida - 175 : 0;
    }

    decremento_vida_especial() {
        this.#vida = this.#vida - 300 >= 0 ? this.#vida - 300 : 0;
    }

    atk_basico(player) {
        if (!player || !this.puedeAtkBasico()) return false;
        this.#energia = this.#energia - 150;
        this.#ki = this.#ki - 200;
        player.decremento_vida();
        this.mostrar_stats();
        return true;
    }

    atk_especial(player) {
        if (!player || !this.puedeAtkEspecial()) return false;
        this.#energia = this.#energia - 300;
        this.#ki = this.#ki - 500;
        player.decremento_vida_especial();
        this.mostrar_stats();
        return true;
    }

    cargarKi() {
        if (this.#ki === 1000 && this.#energia === 1000) {
            return false;
        }
        this.#ki = this.#ki + 300 <= 1000 ? this.#ki + 300 : 1000;
        this.#energia = this.#energia + 200 <= 1000 ? this.#energia + 200 : 1000;
        this.mostrar_stats();
        return true;
    }

    usarSemilla() {
        if (this.#semillas <= 0) {
            return false; 
        }
        
        this.#semillas--;
        this.#vida = 1000; 
        this.#energia = 1000; 
        this.#ki = 1000; 
        this.mostrar_stats();
        return true;
    } 

    getNombre() { return this.#username; }
    getVida() { return this.#vida; }
    getEnergia() { return this.#energia; }
    getKi() { return this.#ki; }
    getSemillas() { return this.#semillas; }
}

export default Game;