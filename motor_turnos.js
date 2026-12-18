const NOMBRE_NEGOCIO = "TecService";

let nombreCliente = "Mariana Rossi";
let servicioSeleccionado = "Reparación de PC";
let fechaTurno = "2027-01-15";
let horaTurno = "15:30";
let codigoCuponIngresado = "PROMO20";

let preciobase = 0;
let descuento = 0;
let precioFinal = 0;
let cuposDisponiblesDia = 1;

let esClienteVIP = true;
let turnoConfirmado = false;

//Escenario A (Cliente Estándar con Cupo)
// esClienteVIP = false;
// codigoCuponIngresado = "";
// cuposDisponiblesDia = 2;
 

//Escenario B (Cliente VIP con Descuento)
// esClienteVIP = true;
// codigoCuponIngresado = "PROMO20";
// cuposDisponiblesDia = 5;

//Escenario C (Sin Disponibilidad)
cuposDisponiblesDia = 0;

//Regla 1: Si los cupos son mayores a 0 entonces el turno se confirma y se descuenta un cupo, sino se cancela la reserva.
if (cuposDisponiblesDia > 0) {
    cuposDisponiblesDia--;
    console.log("Cupo disponible")
    if (servicioSeleccionado === "Diagnóstico de PC") {
        precioBase = 10000;
    } else {
        precioBase = 20000;
    }
/*Regla 2: Si el cliente es VIP o el código de cupón es PROMO20" entonces se aplica un 20% de descuento sobre el precio base.
        Sino, no se aplica ningún descuento
*/
    if (codigoCuponIngresado === "PROMO20" || esClienteVIP) {
        descuento = precioBase * 0.2;
    }
    
    precioFinal = precioBase - descuento;
    turnoConfirmado = true;
    console.log('Reserva Confirmada para ', nombreCliente, '. Total a pagar: $', precioFinal);
} else {
    console.log('Horario no disponible. Seleccione otra fecha')
}