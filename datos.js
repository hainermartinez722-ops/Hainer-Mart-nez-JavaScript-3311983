let num_1 = parseInt(prompt("Ingrese un numero: "))
let num_2 = parseInt(prompt("Ingrese un segundo numero: "))

let suma = num_1 + num_2
let resta = num_1 - num_2
let multiplicacion = num_1 * num_2
let division = num_1 / num_2 

document.write("El resultado de la suma " + num_1 + " + " + num_2 + " = " + suma + "<br>")
document.write("El resultado de la resta " + num_1 + " - " + num_2 + " = " + resta + "<br>")
document.write("El resultado de la multiplicación " + num_1 + " x " + num_2 + " = " + multiplicacion + "<br>")
document.write("El resultado de la división " + num_1 + " / " + num_2 + " = " + division)
