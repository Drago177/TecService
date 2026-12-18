## **Definición del producto y modelo de negocio**

Ficha del producto  
Nombre de plataforma: TecService

Sector/Rubro: Servicio técnico

Propuesta de valor:  
Con este sistema, se podrán reservar turnos las 24hs del día. Evitando las colas de espera de la reserva manual.

Cliente ideal  
Edad aproximada y hábitos: 18 a 45 años, que usen o dependan de una computadora y quieran reservar turnos de una forma cómoda.

Necesidad principal: Confirmación inmediata de disponibilidad sin esperar respuesta telefónica.

Catálogo inicial de servicios  
Servicio 1: Diagnóstico de PC \| Duración estimada (en minutos) 60 \| Precio base (\$10.000).  
Servicio 2: Reparación de PC \| Duración estimada (en minutos) 120 \| Precio base (\$20.000).

## **Diccionario de Datos y Variables del Sistema**

| Nombre de la Variable | Tipo de Dato | Valor de Ejemplo | Descripción y Función en el Sistema |
| :---: | :---: | :---: | ----- |
| **`nombreCliente`** | Texto (`String`) | `"Mariana Rossi"` | Nombre y apellido ingresado por el usuario en el formulario. |
| **`servicioSeleccionado`** | Texto (`String`) | `"Reparación de PC"` | Servicio elegido del catálogo por el cliente. |
| **`fechaTurno`** | Texto / Fecha (`Date`) | `"2027-01-15"` | Día solicitado para la cita. |
| **`horaTurno`** | Texto / Hora (`String`) | `"15:30"` | Horario exacto solicitado para el inicio del servicio. |
| **`codigoCupon`** | Texto (`String`) | `"PROMO20"` | Código de descuento ingresado por el usuario (opcional). |
| **`precioBase`** | Número (`Number`) | `20000` | Valor monetario base del servicio antes de descuentos o recargos. |
| **`esClienteVIP`** | Booleano (`Boolean`) | `true` | Indica si el cliente cuenta con categoría de beneficio frecuente. |
| **`turnoConfirmado`** | Booleano (`Boolean`) | `true` | Estado final del procesamiento de la reserva. |
| **`descuento`** | Número (`Number`) | `0.2` | Cantidad de descuento disponible. |
| **`precioFinal`** | Número (`Number`) | `19600` | Precio final de la reserva |

## **Diagrama de Flujo**
![Diagrama de flujo](./Diagrama_de_Flujo.svg)

## **Pseudocódigo**
```psc
Algoritmo Integrador_1
    Definir nombreCliente, servicioSeleccionado, fechaTurno, horaTurno, codigoCupon Como Cadena
    Definir precioBase, descuento, precioFinal, cuposDisponibles Como Real
    Definir esClienteVIP, turnoConfirmado Como Lógico
	
	cuposDisponibles <- 1
	esClienteVIP <- Falso
	turnoConfirmado <- Falso
	
	Escribir 'Ingrese nombre y apellido'
	Leer nombreCliente
	Escribir 'Ingrese el servicio (Diagnóstico de PC o Reparación de PC)'
	Leer servicioSeleccionado
	Escribir 'Ingrese la fecha deseada (YYYY-MM-DD):'
	Leer fechaTurno
	Escribir 'Ingrese la hora deseada (HH:MM):'
	Leer horaTurno
	Escribir 'Ingrese código de cupón (o presione Enter para omitir):'
	Leer codigoCupon
	
	Si cuposDisponibles>0 Entonces
		Escribir 'Cupo disponible'
		Si servicioSeleccionado='Diagnóstico de PC' Entonces
			precioBase <- 10000
		SiNo
			precioBase <- 20000
		FinSi
		Si codigoCupon=='PROMO20' O esClienteVIP==true Entonces
			descuento <- precioBase*0.20
		SiNo
			descuento <- 0
		FinSi
		precioFinal <- precioBase-descuento
		turnoConfirmado <- Verdadero
		Escribir 'Reserva Confirmada para ', nombreCliente, '. Total a pagar: $', precioFinal
	SiNo
		Escribir 'Horario no disponible. Seleccione otra fecha'
	FinSi
FinAlgoritmo
```