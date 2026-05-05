const prompt = require("prompt-sync")();

let usuario_inicial = "usuario"
let usuario = ""
let contraseña_inicial = "123456"
let contraseña = ""
let intentos = 3
let opcion;
let saldo = 0
let deposito;
let retiro;

do {
    usuario = prompt("Ingrese el usuario:");
    contraseña = parseInt(prompt("Ingrese la contraseña:"));
    intentos -= 1

    if (usuario_inicial != usuario || contraseña_inicial != contraseña) {
        console.log("Los datos son incorrectos.");
    }
    else {
        break;
    }
}
while (intentos > 0);
if (intentos == 0 && (usuario_inicial != usuario || contraseña_inicial != contraseña)) {
    console.log("La cuenta se ha bloqueado.");
}

if (usuario_inicial == usuario && contraseña_inicial == contraseña) {

    do {
        opcion = parseInt(prompt("1.Consultar saldo. | 2.Depositar dinero. | 3.Retirar dinero. | 4.Salir."));

        if (opcion == 1) {
            console.log("Saldo total: " + saldo);
        }

        else if (opcion == 2) {
            deposito = parseInt(prompt("Ingrese el monto a depositar:"));
            saldo += deposito;
        }

        else if (opcion == 3) {
            retiro = parseInt(prompt("Ingrese el monto a retirar:"));
            if (retiro <= saldo) {
                saldo -= retiro
            } else {
                console.log("Saldo insuficiente.");
            }
        }
        else if (opcion == 4) {
            console.log("Saliendo del programa...")
        }
        else {
            console.log("Opción invalida.")
        }



    } while (!(opcion == 4));


}

