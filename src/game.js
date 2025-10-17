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

    mostrar_stats() {
        console.log(`${this.#username} => Vida: ${this.#vida}, Energía: ${this.#energia}, Ki: ${this.#ki}, Semillas: ${this.#semillas}`);
    }

    decremento_vida() {
        this.#vida = Math.max(this.#vida - 175, 0);
    }

    decremento_vida_especial() {
        this.#vida = Math.max(this.#vida - 300, 0);
    }

// Retorna true si la energía y el ki están al 100%
estaAlMaximoKi() {
    return this.#energia >= 1000 && this.#ki >= 1000;
}

// Retorna true si vida, energía y ki están al máximo
estaAlMaximoSemilla() {
    return this.#vida >= 1000 && this.#energia >= 1000 && this.#ki >= 1000;
}


    tieneRecursosBasico() {
    if (this.#energia < 150) {
        Swal.fire({
            icon: "warning",
            title: "¡Energía insuficiente!",
            text: "Necesitas al menos 150 de energía para usar el ataque básico."
        });
        return false;
    }
    if (this.#ki < 200) {
        Swal.fire({
            icon: "warning",
            title: "¡Ki insuficiente!",
            text: "Necesitas al menos 200 de ki para usar el ataque básico."
        });
        return false;
    }
    return true;
}

tieneRecursosEspecial() {
    if (this.#energia < 300) {
        Swal.fire({
            icon: "warning",
            title: "¡Energía insuficiente!",
            text: "Necesitas al menos 300 de energía para usar el ataque especial."
        });
        return false;
    }
    if (this.#ki < 500) {
        Swal.fire({
            icon: "warning",
            title: "¡Ki insuficiente!",
            text: "Necesitas al menos 500 de ki para usar el ataque especial."
        });
        return false;
    }
    return true;
}


    atk_basico(player) {
        if (!player) return;

        if (this.#energia < 150) {
            Swal.fire({ icon: "warning", title: "Energía insuficiente", text: `${this.#username} no tiene suficiente energía.` });
            return;
        }
        if (this.#ki < 200) {
            Swal.fire({ icon: "warning", title: "Ki insuficiente", text: `${this.#username} no tiene suficiente ki.` });
            return;
        }

        this.#energia = Math.max(this.#energia - 150, 0);
        this.#ki = Math.max(this.#ki - 200, 0);
        player.decremento_vida();

        if (player.getVida() <= 0) {
            Swal.fire({
                icon: "error",
                title: `${player.getNombre()} ha sido derrotado`,
                text: `${this.#username} ha ganado el combate.`
            });
        }

        this.mostrar_stats();
    }

    atk_especial(player) {
        if (!player) return;

        if (this.#energia < 300) {
            Swal.fire({ icon: "warning", title: "Energía insuficiente", text: `${this.#username} no tiene suficiente energía.` });
            return;
        }
        if (this.#ki < 500) {
            Swal.fire({ icon: "warning", title: "Ki insuficiente", text: `${this.#username} no tiene suficiente ki.` });
            return;
        }

        this.#energia = Math.max(this.#energia - 300, 0);
        this.#ki = Math.max(this.#ki - 500, 0);
        player.decremento_vida_especial();

        if (player.getVida() <= 0) {
            Swal.fire({
                icon: "error",
                title: `${player.getNombre()} ha sido derrotado`,
                text: `${this.#username} ha ganado el combate.`
            });
        }

        this.mostrar_stats();
    }

    cargarKi() {
        this.#ki = Math.min(this.#ki + 300, 1000);
        this.#energia = Math.min(this.#energia + 200, 1000);
        this.mostrar_stats();
    }

    usarSemilla() {
        if (this.#semillas <= 0) {
            Swal.fire({
                icon: "warning",
                title: "Sin semillas del ermitaño",
                text: `${this.#username} ya no tiene más semillas.`
            });
            return;
        }

        this.#semillas--;
        this.#vida = Math.min(this.#vida + 1000, 1000);
        this.#energia = Math.min(this.#energia + 1000, 1000);
        this.#ki = Math.min(this.#ki + 1000, 1000);
        this.mostrar_stats();
    }

    // Getters
    getNombre() { return this.#username; }
    getVida() { return this.#vida; }
    getEnergia() { return this.#energia; }
    getKi() { return this.#ki; }
    getSemillas() { return this.#semillas; }

    // Método para reiniciar sin recargar
    reiniciarStats() {
        this.#vida = 1000;
        this.#energia = 1000;
        this.#ki = 1000;
        this.#semillas = 3;
    }
}

export default Game;
