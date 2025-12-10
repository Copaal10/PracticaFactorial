
// 1. Pido un número con prompt.
// 2. Lo convierto a Number.
// 3. Valido que sea entero y >= 0.
// 4. Calculo factorial con un bucle.
// 5. Muestro resultado en consola y en el DOM.

let numeroTexto = prompt("Ingresa un número entero (>= 0):");
let numero = Number(numeroTexto);
let contenedor = document.getElementById("resultado");

if (Number.isNaN(numero)) {
  contenedor.textContent = "Error: no ingresaste un número válido.";
} else if (!Number.isInteger(numero)) {
  contenedor.textContent = "Error: debe ser un número entero.";
} else if (numero < 0) {
  contenedor.textContent = "Error: debe ser mayor o igual a 0.";
} else {
  let resultado = 1;
  for (let i = 2; i <= numero; i++) {
    resultado *= i;
    console.log("Paso " + i + ": resultado = " + resultado);
  }
  contenedor.textContent = "El factorial de " + numero + " es: " + resultado;
  console.log("El factorial de " + numero + " es: " + resultado);
}