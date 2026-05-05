const colors = require('colors')


// instaciamos un array de objetos, simulando ser "tipo" productos en una const de nombre "productos"

const productos = [
    {
        id: 1,
        nombreProducto: 'Arroz',
        precio: 750,
        stock: 450
    },
    {
        id: 2,
        nombreProducto: 'Salchicas',
        precio: 1200,
        stock: 500
    },
    {
        id: 3,
        nombreProducto: 'Don Satur',
        precio: 1000,
        stock: 0
    },
    {
        id: 4,
        nombreProducto: 'Harina 000',
        precio: 900,
        stock: 3
    },
    {
        id: 5,
        nombreProducto: 'Alfajor Jorgito de Chocolate',
        precio: 1500,
        stock: 10
    }
]

// función validarStock, la cual recibe 3 parametros y retorna una promesa
// dentro del ejecutor, se tiene un console.log explicativo y un setTimeout para simular asincronia de 2 segs
// dentro del setTimeout se tiene una variable productoEncontrado, la cual recibira el elemento
// en caso de que el metodo find() encuentre el producto que coincida con el nombreDelProducto en el array
// tenemos un if, el cual evalua si productoEncontrado es undefined o no
// esto nos sirve para verificar que hayamos encontrado el producto que cumpla la condicion
// si no es undefined, pasamos a la logica de validacion de stock del producto,
// en este caso, se imprime un console.log explicativo y luego se evalua en un operador ternario el valor
// de la propiedad stock del productoEncontrado si es mayor a la cant a vender entonces ejecuta el resolve pasandole el productoEncontrado,
// si no, ejecuta el reject con un mensaje de error

const validarStock = (producto, array, cantAVender) => {
    return new Promise((resolve, reject) => {
        console.log("Estamos validando si el producto existe y si hay stock del producto..." .yellow)
        setTimeout(() => {
        let productoEncontrado = array.find((e) => e.nombreProducto == producto)
        if (productoEncontrado != undefined) {
            console.log("El producto existe. Validando stock..." .green)
            productoEncontrado.stock >= cantAVender? resolve (productoEncontrado) : reject("No hay stock disponible del producto" .red)
        }
        }, 2000)
    })
}


// función realizarTransferencia, la cual recibe dos parametros, un producto y la cantAVender
// y retorna un obj proemsa, dentro del ejecutor se tiene un console.log explicativo
// luego se tiene un setTimeout de 1 seg, dentro de este actualizamos el valor de la propiedad stock del producto
// y le restamos la cant a vender del mismo, por ultimo ejecuta el resolve con un mensaje de éxito


const realizarTransferencia = (producto, cantAVender) => {
    return new Promise((resolve, reject) => {
        console.log(`Realizando la venta de ${cantAVender} items de este producto: ${producto.nombreProducto}` .yellow)
        setTimeout(() => {
            producto.stock = producto.stock - cantAVender
            resolve("Venta realizada con éxito" .green)
        }, 1000)
    })
}

// función generarEtiqueta, la cual recibe como parametro el nombre del producto
// y retorna una promesa, dentro del ejecutor se tiene un console.log explicativo
// luego se tiene un setTimeout de 4 segs, dentro de este mismo, se declara la variable "hayTinta"
// luego se tiene un operador ternario, el cual evalua si el nombre del producto es arroz o salchicas
// y en caso de que sea alguno de esos dos, se le asigna el valor false a la variable hayTinta
// esto paraa testear el escenario que no haya tinta para imprirmir
// luego tenemos otro operador ternario que utilizamos para evaluar la condición de que hayTinta sea true o false
// si es true, ejecuta el resolve con un mensaje de éxito
// si es false, ejecuta el reject con un mensaje de error


const generarEtiqueta = (nombreProducto) => {
    return new Promise((resolve, reject) => {
        console.log("Estamos generando la etiqueta post venta" .yellow)
        setTimeout(() => {
        let hayTinta;
        nombreProducto === 'Arroz' || nombreProducto === 'Salchicas' ? hayTinta = false : hayTinta = true
        hayTinta ? resolve(`Etiqueta de la venta del producto ${nombreProducto} imprimida!!!` .green) : reject("No hay tinta suficiente para imprimir la etiqueta" .red)
        }, 4000)
    })
} 

// función procesarOperacionDeVenta, la cual es asincronica, y recibe 3 parametros (nombreProducto, productos, y cantAVender)
// dentro de esta misma se tiene un try catch con finally
// dentro del try tenemos una const "productoValidado" el cual esperara el resultado de la promesa que retorna la funcion validarStock
// luego hay un console.log de forma explicativa, y se instancia otra const de nombre "ventaRealizada"
// la cual esperara el resultado de la promesa que retorna la funcion realizarTransferencia
// después se tiene otro console.log con el valor de la constante ventaRealizada, que es basicamente el resolve de la promesa
// luego se tiene una const "etiquetaGenerada" la cual esperara el resultado de la promesa que retorna la funcion generarEtiqueta
// por ultimo se imprime el valor de la constante etiquetaGenerada, que mostrara el mensaje de exito pasado como argumento en el resolve
// se tiene un .catch para capturar los errores, mas especificameante las promesas no cumplidas, es decir las que invocan el reject
// entonces recibira estos errores al recibirlos como parametros y imprimira el error especifico de la promesa que no se cumpla 
// y por el finally para informar que la operacion ha terminado 

const procesarOperacionDeVenta = async (nombreProducto, productos, cantAVender) => {
    try {
        const productoValidado = await validarStock(nombreProducto, productos, cantAVender)
        console.log("El producto disponible del stock necesario para procesar la venta" .green)
        const ventaRealizada = await realizarTransferencia(productoValidado, cantAVender)
        console.log(ventaRealizada)
        const etiquetaGenerada = await generarEtiqueta(nombreProducto)
        console.log(etiquetaGenerada)
    } catch (err) {
        console.log(err)
    }
    finally {
        console.log("Operación finalizada!" .yellow) 
    }
}

console.log("----------- Ejecutando flujo con un producto disponible en stock -----------" .yellow)
procesarOperacionDeVenta('Alfajor Jorgito de Chocolate', productos, 3)
setTimeout(() => {
    console.log("----------- Ejecutando flujo con un producto no disponible en stock -----------" .yellow)
    procesarOperacionDeVenta('Don Satur', productos, 1)
}, 8000)
setTimeout(() => {
    console.log("----------- Ejecutando flujo sin tinta suficiente para imprimir la etiqueta -----------" .yellow)
    procesarOperacionDeVenta('Arroz', productos, 1)
}, 15000)


