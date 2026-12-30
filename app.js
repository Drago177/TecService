/* Ingeniería de Prompts Aplicada:
Actúa como un Ingeniero de Software experto en JavaScript y automatización de negocios.
Necesito que escribas el código de lógica principal para mi archivo app.js correspondiente a mi proyecto: TecService.

Contexto de Datos de Entrada:
- Declara una constante para el nombre comercial de la empresa: NOMBRE_NEGOCIO = "TecService".
- Declara las constantes de precios fijos de los servicios que ofrece el negocio:
  - PRECIO_DIAGNOSTICO_PC = 10000 (Diagnóstico de PC)
  - PRECIO_REPARACION_PC = 20000 (Reparación de PC)
- Declara variables mutables con let para simular una reserva en caja:
  - nombreCliente = "Mariana Rossi"
  - servicioElegido = "Reparación de PC"
  - dineroIngresado = 25000
  - precioServicio = 0
  - vuelto = 0
  - dineroFaltante = 0

Reglas Lógicas de Negocio (Algoritmo):
- Modela la evaluación condicional mediante if / else if / else para verificar qué servicio seleccionó el cliente ("Diagnóstico de PC" o "Reparación de PC").
- Dentro de cada servicio válido, realiza la comparación financiera para verificar si dineroIngresado cubre el costo del servicio (dineroIngresado >= precioServicio).
- Si el dinero cubre el costo, calcula el vuelto y muestra un mensaje de confirmación en consola con los datos de la reserva y el vuelto.
- Si no cubre, calcula cuánto dinero falta y muestra en consola con console.log indicando el monto faltante.
- Si el servicio no existe, muestra en consola con console.log el error.

Restricciones Técnicas:
- Devuélveme el código JavaScript puro, estructurado, bajo convención camelCase para variables (y UPPER_SNAKE_CASE para constantes), con comentarios explicativos cortos y sin funciones avanzadas no vistas en los fundamentos.

*/

// Constantes de configuración del negocio y precios fijos
const NOMBRE_NEGOCIO = "TecService";
const PRECIO_DIAGNOSTICO_PC = 10000;
const PRECIO_REPARACION_PC = 20000;

// Variables mutables para simular una reserva en caja
let nombreCliente = "Mariana Rossi";
let servicioElegido = "Reparación de PC";
let dineroIngresado = 25000;
let precioServicio = 0;
let vuelto = 0;
let dineroFaltante = 0;

/*
Parágrafo de Auditoría Técnica Humana:
    La estructura condicional primero verifica que el servicio elegido sea válido y le asigna el precio correspondiente.
    Luego si el precio se estableció verifica si el dinero ingresado es suficiente para cubrir el precio del servicio y calcula el vuelto.
    En caso contrario calcula el dinero que falta para cubrirlo. 
*/

// Paso 1: Evaluar el servicio seleccionado y asignar su precio
if (servicioElegido === "Diagnóstico de PC") {
    precioServicio = PRECIO_DIAGNOSTICO_PC;
} else if (servicioElegido === "Reparación de PC") {
    precioServicio = PRECIO_REPARACION_PC;
} else {
    // Servicio no encontrado en el catálogo
    console.log("Error en " + NOMBRE_NEGOCIO + ": El servicio \"" + servicioElegido + "\" no existe.");
}

// Paso 2: Verificar el pago únicamente si el servicio es válido
if (precioServicio > 0) {
    if (dineroIngresado >= precioServicio) {
        vuelto = dineroIngresado - precioServicio;
        console.log("=== " + NOMBRE_NEGOCIO + " - Reserva Confirmada ===");
        console.log("Cliente: " + nombreCliente);
        console.log("Servicio: " + servicioElegido);
        console.log("Costo del servicio: $" + precioServicio);
        console.log("Dinero ingresado: $" + dineroIngresado);
        console.log("Su vuelto es: $" + vuelto);
    } else {
        dineroFaltante = precioServicio - dineroIngresado;
        console.log("=== " + NOMBRE_NEGOCIO + " - Pago Insuficiente ===");
        console.log("Cliente: " + nombreCliente);
        console.log("Servicio: " + servicioElegido);
        console.log("Costo del servicio: $" + precioServicio);
        console.log("Dinero ingresado: $" + dineroIngresado);
        console.log("Dinero faltante: $" + dineroFaltante);
    }
}
