

const prompt = require("prompt-sync")();

// BASE COMÚN - MENÚ

const menu = [
    {
        nombre: "Bandeja Paisa",
        precio: 25000,
        categoria: "fuerte",
        disponible: true
    },
    {
        nombre: "Jugo de Mango",
        precio: 8000,
        categoria: "bebida",
        disponible: true
    },
    {
        nombre: "Cheesecake",
        precio: 12000,
        categoria: "postre",
        disponible: false
    }
];

/*
console.log(menu[1].precio);
Esto funciona porque:

Los índices empiezan en 0.
menu[0] → primer plato.
menu[1] → segundo plato.
.precio → accede al precio de ese plato.
*/

// RETO 1 - MOSTRAR MENÚ

function mostrarMenu(menu) {
    for (let plato of menu) {
        console.log(`${plato.nombre} - $${plato.precio}`);//uso: ${} = Esto se llama interpolación de variables. Permite meter variables dentro de un texto.
    }
}

console.log("=== MENÚ COMPLETO ===");
mostrarMenu(menu);

/*
Respuesta "Para pensar"

Conviene pasar el menú como parámetro porque la función se vuelve más reutilizable. Por ejemplo, podrías tener:

const menuAlmuerzo = [...];
const menuCena = [...];

mostrarMenu(menuAlmuerzo);
mostrarMenu(menuCena);

Si la función dependiera directamente de una variable global llamada menu, 
solo serviría para ese menú específico y sería más difícil reutilizarla con otros menús.
*/

// RETO 2 - SOLO DISPONIBLES

function soloDisponibles(menu) {
    let disponibles = [];

    for (let plato of menu) {
        if (plato.disponible === true) {
            disponibles.push(plato);
        }
    }

    return disponibles;
}

const platosDisponibles = soloDisponibles(menu);

console.log("\n=== PLATOS DISPONIBLES ===");
mostrarMenu(platosDisponibles);


/*
¿Por qué usar return y no console.log?

porque console.log() solo muestra información en pantalla, pero no devuelve nada.
console.log() → mostrar.
return → entregar un valor para que otra parte del programa lo use
*/

// RETO 3 - PEDIDO

const pedido = [];

pedido.push(menu[0]);
pedido.push(menu[1]);
pedido.push(menu[2]);

console.log("\n=== PEDIDO INICIAL ===");
console.log(pedido);

const platoCancelado = pedido.pop();

console.log("\nPlato cancelado:");
console.log(platoCancelado);

console.log("\n=== PEDIDO FINAL ===");
console.log(pedido);

/*
pop te devuelve el plato que quitó. ¿En qué se parece a return?

Se parecen porque ambos entregan un valor que podemos guardar en una variable.

La diferencia es que:
pop() devuelve el último elemento de un array.
return permite que una función devuelva cualquier valor que nosotros decidamos.
*/

// RETO 4 - CALCULAR CUENTA

function calcularCuenta(pedido) {
    let subtotal = 0;

    for (let plato of pedido) {
        subtotal += plato.precio;
    }

    let iva = subtotal * 0.19;

    return subtotal + iva;
}

const totalPedido = calcularCuenta(pedido);

console.log("\n=== TOTAL DEL PEDIDO ===");
console.log(`Total con IVA: $${totalPedido}`);

/*
Las variables declaradas con let solo existen dentro del bloque donde fueron creadas.
A esto se le llama alcance de variable (scope).

El total puede usarse fuera porque fue devuelto con: return subtotal + iva;
y guardado en: const total = calcularCuenta(pedido);

En cambio: let iva = subtotal * 0.19;  solo existe dentro de la función donde fue creada.

let dentro de una función → solo vive dentro de esa función.
return → saca un valor de la función para usarlo afuera.
subtotal += valor → sirve para acumular cantidades en una variable.
*/

// RETO 5 - PEDIDO POR TECLADO

console.log("\n=== MENÚ NUMERADO ===");

for (let i = 0; i < menu.length; i++) {
    console.log(`${i + 1}. ${menu[i].nombre} - $${menu[i].precio}`);
}

let opcion = Number(
    prompt("\nIngrese el número del plato que desea agregar: ")
);

if (opcion >= 1 && opcion <= menu.length) {
    pedido.push(menu[opcion - 1]);

    console.log("\nPlato agregado:");
    console.log(menu[opcion - 1].nombre);

    const nuevoTotal = calcularCuenta(pedido);

    console.log(`Total actualizado con IVA: $${nuevoTotal}`);
} else {
    console.log("Opción no válida");
}

// BONUS - PLATOS POR CATEGORÍA

function platosPorCategoria(menu, categoria) {
    return menu.filter(
        plato => plato.categoria === categoria
    );
}

console.log("\n=== BEBIDAS ===");

const bebidas = platosPorCategoria(menu, "bebida");

mostrarMenu(bebidas);












