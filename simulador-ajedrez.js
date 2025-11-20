const PUNTOS_VICTORIA = 1;
const PUNTOS_EMPATE = 0.5;
const PUNTOS_DERROTA = 0;

let partidas = [];
let jugador1 = "";
let jugador2 = "";
let puntosJugador1 = 0;
let puntosJugador2 = 0;

function iniciarSimulador() {
    console.log("SIMULADOR DE AJEDREZ");
    
    alert("Bienvenido!!, ingresa a dos jugadores para crear una partida");
    
    ingresarJugadores();
    
    let continuar = true;
    while (continuar) {
        registrarPartida();
        continuar = confirm("queres registrar otra partida?");
    }
    
    mostrarResumen();
}

function ingresarJugadores() {
    jugador1 = prompt("Ingresa el nombre del Jugador 1:");
    jugador2 = prompt("Ingresa el nombre del Jugador 2:");
    
    console.log("Jugador 1: " + jugador1);
    console.log("Jugador 2: " + jugador2);
    
    alert("Jugadores registrados:\n" + jugador1 + " vs " + jugador2);
}

function registrarPartida() {
    console.log("nueva partida!!");
    
    let resultado = prompt("quien gano la partida??\n\n1 - " + jugador1 + "\n2 - " + jugador2 + "\n3 - Empate\n\nIngresa 1, 2 o 3:");
    
    resultado = parseInt(resultado);
    
    let ganador = "";
    let puntosJ1 = 0;
    let puntosJ2 = 0;
    
    if (resultado === 1) {
        ganador = jugador1;
        puntosJ1 = PUNTOS_VICTORIA;
        puntosJ2 = PUNTOS_DERROTA;
        puntosJugador1 += PUNTOS_VICTORIA;
    } else if (resultado === 2) {
        ganador = jugador2;
        puntosJ1 = PUNTOS_DERROTA;
        puntosJ2 = PUNTOS_VICTORIA;
        puntosJugador2 += PUNTOS_VICTORIA;
    } else if (resultado === 3) {
        ganador = "tablas";
        puntosJ1 = PUNTOS_EMPATE;
        puntosJ2 = PUNTOS_EMPATE;
        puntosJugador1 += PUNTOS_EMPATE;
        puntosJugador2 += PUNTOS_EMPATE;
    }
    
    partidas.push({
        numero: partidas.length + 1,
        ganador: ganador,
        puntosJ1: puntosJ1,
        puntosJ2: puntosJ2
    });
    
    console.log("Partida registrada: Ganador = " + ganador);
    
    alert("Partida registrada:\nGanador: " + ganador + "\n\nPuntos actuales:\n" + jugador1 + ": " + puntosJugador1 + "\n" + jugador2 + ": " + puntosJugador2);
}

function mostrarResumen() {
    console.log("\nresumen");
    
    let mensaje = "resumen\n\n";
    mensaje += "Total de partidas: " + partidas.length + "\n\n";
    mensaje += "historial de las partidas:\n";
    
    for (let i = 0; i < partidas.length; i++) {
        mensaje += "Partida " + partidas[i].numero + ": " + partidas[i].ganador + "\n";
        console.log("Partida " + partidas[i].numero + ": " + partidas[i].ganador);
    }
    
    mensaje += "\nPUNTOS FINALES:\n";
    mensaje += jugador1 + ": " + puntosJugador1 + " puntos\n";
    mensaje += jugador2 + ": " + puntosJugador2 + " puntos\n\n";
    
    if (puntosJugador1 > puntosJugador2) {
        mensaje += "GANADOR: " + jugador1 + "!!";
        console.log("GANADOR: " + jugador1);
    } else if (puntosJugador2 > puntosJugador1) {
        mensaje += "GANADOR: " + jugador2 + "!!";
        console.log("GANADOR: " + jugador2);
    } else {
        mensaje += "tablass";
        console.log("tablas");
    }
    
    alert(mensaje);
    
    console.log("\nPuntos finales:");
    console.log(jugador1 + ": " + puntosJugador1);
    console.log(jugador2 + ": " + puntosJugador2);
}