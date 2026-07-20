// Solicitud de datos al usuario
const nombreCliente = prompt("Ingresá tu nombre:");

const pesoFigura = parseFloat(
    prompt("Ingresá el peso de una figura en gramos:")
);

const precioMaterialKg = parseFloat(
    prompt("Ingresá el precio del material por kilogramo en dólares:")
);

const cantidadFiguras = parseInt(
    prompt("Ingresá la cantidad de figuras que querés imprimir:")
);

// Procesamiento de la información
const pesoTotal = pesoFigura * cantidadFiguras;
const costoPorGramo = precioMaterialKg / 1000;
const costoTotalMaterial = pesoTotal * costoPorGramo;

// Construcción del mensaje final
const mensaje = "Hola, " + nombreCliente +
    ". Para imprimir " + cantidadFiguras +
    " figura(s), con un peso total de " + pesoTotal +
    " gramos, el costo estimado del material es de $" +
    costoTotalMaterial.toFixed(2) + ".";

// Salida de datos
console.log(mensaje);
alert(mensaje);