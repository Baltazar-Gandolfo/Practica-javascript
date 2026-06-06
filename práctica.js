//VARIABLES
// Pregunta 1 - Crear dos variables numéricas y sumarlas en una 3er variable
let numero1 = 10;
let numero2 = 20;
let suma = numero1 + numero2;
console.log(suma); // 30


// Pregunta 2 - Crear dos variables String y concatenarlas en una 3er variable
let string1 = "Hola ";
let string2 = "Mundo";
let concatenacion = string1 + string2;
console.log(concatenacion); // "Hola Mundo"


// Pregunta 3 - Crear dos variables String y sumar su largo (length) en una 3er variable
let palabra1 = "JavaScript";
let palabra2 = "Programacion";
let sumaLargos = palabra1.length + palabra2.length;
console.log(sumaLargos); // 22

//STRINGS
// Pregunta 4 - Convertir string a mayúsculas con toUpperCase
let texto4 = "hola mundo js";
let mayusculas = texto4.toUpperCase();
console.log(mayusculas); // "HOLA MUNDO JS"


// Pregunta 5 - Obtener los primeros 5 caracteres con substring
let texto5 = "programacion";
let primerosCinco = texto5.substring(0, 5);
console.log(primerosCinco); // "progr"


// Pregunta 6 - Obtener los últimos 3 caracteres con substring
let texto6 = "programacion";
let ultimosTres = texto6.substring(texto6.length - 3);
console.log(ultimosTres); // "ion"


// Pregunta 7 - Primera letra en mayúscula y el resto en minúscula
let texto7 = "jAVASCRIPT";
let capitalizado = texto7.substring(0, 1).toUpperCase() + texto7.substring(1).toLowerCase();
console.log(capitalizado); // "Javascript"


// Pregunta 8 - Encontrar la posición del primer espacio con indexOf
let texto8 = "hola mundo javascript";
let posEspacio = texto8.indexOf(" ");
console.log(posEspacio); // 4


// Pregunta 9 - Capitalizar la primera letra de cada palabra
let texto9 = "javascript programacion";
let posEspacio9 = texto9.indexOf(" ");

let palabra9_1 = texto9.substring(0, 1).toUpperCase() + texto9.substring(1, posEspacio9).toLowerCase();
let palabra9_2 = texto9.substring(posEspacio9 + 1, posEspacio9 + 2).toUpperCase() + texto9.substring(posEspacio9 + 2).toLowerCase();

let resultado9 = palabra9_1 + " " + palabra9_2;
console.log(resultado9); // "Javascript Programacion"

//ARRAYS
// Array base que se usa en todos los ejercicios
let meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];


// Pregunta 10 - Mostrar los meses 5 y 11 (índice 4 y 10)
console.log(meses[4]);  // "Mayo"
console.log(meses[10]); // "Noviembre"


// Pregunta 11 - Ordenar el array alfabéticamente
let mesesOrdenados = [...meses].sort();
console.log(mesesOrdenados);


// Pregunta 12 - Agregar un elemento al principio y al final
meses.unshift("MesAntes");
meses.push("MesDespues");
console.log(meses);


// Pregunta 13 - Quitar un elemento del principio y del final
meses.shift();
meses.pop();
console.log(meses);


// Pregunta 14 - Invertir el orden del array
let mesesInvertidos = [...meses].reverse();
console.log(mesesInvertidos);


// Pregunta 15 - Unir todos los elementos en un string separado por guión
let mesesUnidos = meses.join("-");
console.log(mesesUnidos);
// "Enero-Febrero-Marzo-Abril-Mayo-Junio-Julio-Agosto-Septiembre-Octubre-Noviembre-Diciembre"


// Pregunta 16 - Copia del array desde Mayo (índice 4) hasta Noviembre (índice 10)
let mayoANoviembre = meses.slice(4, 11);
console.log(mayoANoviembre);
// ["Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre"]

//IF-ELSE
// Pregunta 17 - Número aleatorio entre 0 y 1 con Math.random()
let numeroAleatorio = Math.random();

if (numeroAleatorio >= 0.5) {
    alert("Greater than 0,5");
} else {
    alert("Lower than 0,5");
}


// Pregunta 18 - Variable Age con rangos de edad
let age = 25;

if (age < 2) {
    alert("Bebe");
} else if (age >= 2 && age <= 12) {
    alert("Niño");
} else if (age >= 13 && age <= 19) {
    alert("Adolescente");
} else if (age >= 20 && age <= 30) {
    alert("Joven");
} else if (age >= 31 && age <= 60) {
    alert("Adulto");
} else if (age >= 61 && age <= 75) {
    alert("Adulto mayor");
} else {
    alert("Anciano");
}

//FOR
// Pregunta 19 - Array con 5 palabras y recorrerlo con for mostrando alertas
let palabras = ["casa", "perro", "auto", "libro", "mesa"];

for (let i = 0; i < palabras.length; i++) {
    alert(palabras[i]);
}


// Pregunta 20 - Capitalizar la primera letra de cada palabra y mostrar alerta
for (let i = 0; i < palabras.length; i++) {
    palabras[i] = palabras[i].substring(0, 1).toUpperCase() + palabras[i].substring(1).toLowerCase();
    alert(palabras[i]);
}


// Pregunta 21 - Variable sentence que acumula todas las palabras del array
let sentence = "";

for (let i = 0; i < palabras.length; i++) {
    sentence = sentence + palabras[i] + " ";
}

alert(sentence); // "Casa Perro Auto Libro Mesa "


// Pregunta 22 - Array vacío que se llena con los números de cada repetición (0 al 9)
let numerosArray = [];

for (let i = 0; i < 10; i++) {
    numerosArray.push(i);
}

console.log(numerosArray); // [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

//FUNCTIONS
// Pregunta 23 - Función suma básica
function suma(a, b) {
    return a + b;
}

let resultadoSuma = suma(5, 3);
console.log(resultadoSuma); // 8


// Pregunta 24 - Función suma con validación de tipo número
function suma(a, b) {
    if (isNaN(a) || isNaN(b)) {
        alert("Uno de los parámetros tiene error");
        return NaN;
    }
    return a + b;
}

let resultadoSuma = suma(5, "hola");
console.log(resultadoSuma); // NaN


// Pregunta 25 - Función validateInteger
function validateInteger(numero) {
    return Number.isInteger(numero);
}

console.log(validateInteger(5));   // true
console.log(validateInteger(5.3)); // false


// Pregunta 26 - Función suma con validación de enteros
function suma(a, b) {
    if (isNaN(a) || isNaN(b)) {
        alert("Uno de los parámetros tiene error");
        return NaN;
    }
    if (!Number.isInteger(a) || !Number.isInteger(b)) {
        alert("Uno de los parámetros tiene decimales, se redondeará el resultado");
        return Math.round(a + b);
    }
    return a + b;
}

let resultadoSuma = suma(5.7, 3.2);
console.log(resultadoSuma); // 9


// Pregunta 27 - Validación de enteros extraída en función separada
function validateInteger(numero) {
    return Number.isInteger(numero);
}

function suma(a, b) {
    if (isNaN(a) || isNaN(b)) {
        alert("Uno de los parámetros tiene error");
        return NaN;
    }
    if (!validateInteger(a) || !validateInteger(b)) {
        alert("Uno de los parámetros tiene decimales, se redondeará el resultado");
        return Math.round(a + b);
    }
    return a + b;
}

let resultadoSuma = suma(4, 6);
console.log(resultadoSuma); // 10