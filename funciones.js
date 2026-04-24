function saludar() {
    document.getElementById('resultados').innerHTML += "<p>Hola mundo</p>";
}
saludar();

function sumarValores(num1, num2) {
    let resultado = num1 + num2;
    document.getElementById('resultados').innerHTML += "<p>La suma de " + num1 + " y " + num2 + " es: " + resultado + "</p>";
}
sumarValores(10, 20);

function incrementar(num3, num4) {
    num3 = num3 + 1;
    num4 = num4 + 5;
    document.getElementById('resultados').innerHTML += "<p>num3: " + num3 + ", num4: " + num4 + "</p>";
}
incrementar(5, 10);

function multiplicar(num5, num6) {
    let resultado = num5 * num6;
    document.getElementById('resultados').innerHTML += "<p>Números: " + num5 + " y " + num6 + ". Multiplicación: " + resultado + "</p>";
}
multiplicar(4, 3);

function multiplicarPorDiez() {
    let numIngresado = parseInt(prompt("Ingrese un número para multiplicar por 10:"));
    let resultado = numIngresado * 10;
    document.getElementById('resultados').innerHTML += "<p>El número " + numIngresado + " multiplicado por 10 es: " + resultado + "</p>";
}
multiplicarPorDiez();

// 7) Función Escribir por consola suma de a y b
function sumarAConsola() {
    let a = parseFloat(prompt("ingrese el primer número"));
    let b = parseFloat(prompt("ingrese el segundo número"));
    console.log("Resultado suma", a + b);
}
sumarAConsola();

function verificarMayorDiez() {
    let num = parseInt(prompt("Ingrese un número:"));
    if (num > 10) {
        document.getElementById('resultados').innerHTML += "<p>El número " + num + " es mayor a 10</p>";
    }
}
verificarMayorDiez();

function verificarLegalidad() {
    let edad = parseInt(prompt("Ingrese su edad:"));
    if (edad >= 18) {
        document.getElementById('resultados').innerHTML += "<p>Edad " + edad + ": Es mayor de edad legalmente</p>";
    } else {
        document.getElementById('resultados').innerHTML += "<p>Edad " + edad + ": Es menor de edad legalmente</p>";
    }
}
verificarLegalidad();

function mostrarMayorMenor(n1, n2) {
    if (n1 > n2) {
        document.getElementById('resultados').innerHTML += "<p>El mayor es " + n1 + " y el menor es " + n2 + "</p>";
    } else {
        document.getElementById('resultados').innerHTML += "<p>El mayor es " + n2 + " y el menor es " + n1 + "</p>";
    }
}
mostrarMayorMenor(8, 15);

function ordenarTresNumeros(nu1, nu2, nu3) {
    let array = [nu1, nu2, nu3];
    let ordenado = array.sort();
    document.getElementById('resultados').innerHTML += "<p>Ordenados: " + array + "</p>";
}
ordenarTresNumeros(30, 10, 20);

function definirNumero() {
    let num = parseFloat(prompt("Ingrese un número:"));
    
    if (num > 0) {
        document.getElementById('resultados').innerHTML += "<p>" + num + " es positivo</p>";
    } else if (num < 0) {
        document.getElementById('resultados').innerHTML += "<p>" + num + " es negativo</p>";
    } else {
        document.getElementById('resultados').innerHTML += "<p>Es cero</p>";
    }

}
definirNumero();

function numeroParInpar() {
    let num = parseFloat(prompt("Ingrese un número:"));
    if (num % 2 == 0) {
        document.getElementById('resultados').innerHTML += "<p>" + num + " es par</p>";
    } else {
        document.getElementById('resultados').innerHTML += "<p>" + num + " es impar</p>";
    }
}
numeroParInpar();