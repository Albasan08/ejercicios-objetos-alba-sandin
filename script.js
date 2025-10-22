// Ejercicio 1 - Crear un objeto persona
// Enunciado: Crea un objeto persona que tenga las propiedades: nombre, edad, y ciudad. Luego impre cada propiedad por separado en la consola.

const persona = {
    nombre: "Alba",
    edad: 27,
    ciudad: "Vitoria-Gasteiz",
};

console.log(persona.nombre);
console.log(persona.edad);
console.log(persona.ciudad);

// Ejercicio 2 - Modificar propiedades
// Enunciado: A partir del objeto persona anterior, cambia el valor de la propiedad ciudad y añade una nueva propiedad llamada profesión. Luego imprime el objeto actualizado en la consola.

persona.ciudad = "Barcelona";
persona.profesion = "Marketing";

console.log(persona);

// Ejercicio 3 - Objeto libro
// Enunciado: Crea un objeto llamado libro con las propiedades tiutulo, autor y añoPublicacion. Añade un método llamado resumen que devuelva una cadena con un resumen del libro. Ejemplo de salida: "El libro 'Cien años de soledad' fue escrito por Gabriel García Márquez en 1967"

const libro = {
    titulo: "'Cien años de soledad'",
    autor: "Gabriel Carcia Márquez",
    anioPubiclación: 1967,
    resumen: function() {
        return `El libro ${libro.titulo} fue escrito por ${libro.autor} en ${libro.año}`;
    },
}

console.log(libro);
console.log(libro.resumen);

// Ejercicio 4 - Array de objetos
// Enunciado: Crea un array llamado estudiantes que contenga tres objetos. Cada objeto debe representar un estudiante con las propiedades: nombre, edad y notaFinal. Luego, recorre el array e imprime el nombre y la nota final de cada estudiante.

const estudiantes = [
    estudiante1 = {
        nombre: "Alba",
        edad: 27,
        notaFinal: 10,
    },
    
    estudiante2 = {
        nombre: "Maialen",
        edad: 29,
        notaFinal: 9,
    },

    estudiante3 = {
        nombre: "Maider",
        edad: 28,
        notaFinal: 8,
    }
]

for (let estudiante of estudiantes) {
    console.log(estudiante.nombre,);
    console.log(estudiante.notaFinal);
}

// Ejercicio 5 - Método para calcular la edad
// Enunciado: Crea un objeto persona con las propiedades nombre, anioNacimiento y un método llamado calcularEdad que devuelva la edad actual de la persona basado en el año de nacimiento.

const persona2 = {
    nombre: "Irati",
    anioNacimiento: 2000,
    calcularEdad: function() {
        let anioActual = 2025;
            return anioActual - persona2.anioNacimiento;
    }
}

// Ejercicio 6 - Objeto coche
// Enunciado: Crea un objeto llamado coche con las propiedades marca, modelo, año y velocidadActual. Añade un método acelerar que incremente la velocidad actual en 10 unidades y otro método frenar que disminuya la velocidad actual en 10 unidades. Asegúrate de que la velocidad no sea negativa.

const coche = {
    marca: "Toyota",
    modelo: "Sol",
    anio: 2004,
    velocidadActual: 100,
    acelerar: function() {
        return velocidadActual += 10;
    },
    frenar: function() {
        if (velocidadActual > 10) {
            return velocidadActual -= 10;
        } else {
            return "No válido"
        }
    } 
}

// Ejercicio 7 - Recorrer un objeto
// Enunciado: Crea un producto con las propiedades nombre, precio, cantidad. Usa ciclo for...in para imprimir todas las propiedades y sus valores

const producto = {
    nombre: "Cama",
    precio: 1000,
    cantidad: 5,
}

for (let propiedad in producto) {
    console.log(`${propiedad} : ${persona[propiedad]}`)
}

// Ejercicio 8 - Contar propiedades
// Enunciado: Crea un objeto animal con al menos cinco propiedades. Luego escribe una función que cuente y devuelva el número de propiedades que tiene el objeto

const animal = {
    especie: "Perro",
    raza: "Mezcla",
    nombre: "Ilargi",
    color: "Marrón",
    edad: 8,
};

function contarYDevolver(animal) {
    for (let propiedades in animal) {
       return Object.keys(animal).length; // si solo pone keys te devolvería el nombre de las propiedades
    }
};
console.log(contarYDevolver(animal));

// Ejercicio 9 - Objeto dentro de otro objeto
// Enunciado: Crea un objeto empresa que tenga las propiedades nombre y direccion. La propiedad direccion debe ser otro objeto con calle, ciudad y codigoPostal. Luego accede a las propiedades del objeto anidado e imprímelas.

const empresa = {
    nombre: "The Bridge",
    direccion: {
        calle: "Calle Ejemplo 2",
        ciudad: "Vitoria-Gasteiz",
        codigoPostal: 01002,
    }
}

console.log(empresa.direccion.calle);
console.log(empresa.direccion.ciudad);
console.log(empresa.direccion.codigoPostal);

// Ejercicio 10 - Añadir métodos a objetos
// Enunciado: Crea un objeto cuentBancaria con las propiedades titular, saldo. Añade métodos depositar y retirar que modifique el saldo según sea necesario. El método retirar debe asegurarse que no se pueda retirar más dinero del que hay disponible.

const cuentaBancaria = {
    titular: "Alba",
    saldo: 15000,
    depositar: function() {
        let entrada = 2000;
        return saldo + entrada;
    },
    retirar: function() {
        if (saldo > 0) {
            let salida = 2000;
            return saldo - salida
        } else {
            return "No puedes sacar dinero, tu cuenta estaría en negativo";
        };
    },
}
