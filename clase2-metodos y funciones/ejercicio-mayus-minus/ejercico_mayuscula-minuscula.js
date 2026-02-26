let texto = prompt("Ingrese un texto o una frase:");

function conversion(texto) {
    if (texto === texto.toUpperCase() && texto !== texto.toLowerCase()) {
        document.writeln("El texto está en MAYÚSCULAS. <br>");
        document.writeln("Resultado: " + texto.toLowerCase());
    } 
    else if (texto === texto.toLowerCase() && texto !== texto.toUpperCase()) {
        document.writeln("El texto está en minúsculas. <br>");
        document.writeln("Resultado: " + texto.toUpperCase());
    } 
    else {
        document.writeln("El texto es mixto. Aquí tienes ambas formas: <br>");
        document.writeln("En mayúsculas: " + texto.toUpperCase() + "<br>");
        document.writeln("En minúsculas: " + texto.toLowerCase());
    }
}

conversion(texto);