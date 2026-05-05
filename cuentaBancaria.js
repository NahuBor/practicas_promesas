const colors = require('colors')

// Instanciamos un array de objetos, simulando ser "tipo" personas. 

const cuentas = [{
    id: 0,
    cbu: "33333333",
    nombre: "Nahuelito",
    apellido: "Borja",
    email: "nahuelemilianoborja33@gmail.com",
    saldo: 10000
},
{
    id: 1,
    cbu: "44444444",
    nombre: "Pepe",
    apellido: "Argento",
    email: "pepeargento123@gmail.com",
    saldo: 0
},
{
    id: 2,
    cbu: "55555555",
    nombre: "Juan",
    apellido: "Perez",
    email: "juanperez@hotmail.com",
    saldo: 0
}
]

// Función realizarTransferencia, la cual recibe 3 parámetros (userValidado, monto, usuarioDestino)
// Y retorna una promesa, dentro del ejecutor se tiene un console.log de forma explicativa
// A su vez, un setTimeOut para simular una operación asincronica, con un tiempo de 10 segundos
// Luego, actualizamos el valor de la propiedad del objeto userValidado, y le descontamos el monto
// Luego, actualizamos el valor de la propiedad del objeto usuarioDestino, y le sumamos el monto
// Finalmente, retornamos una promesa con un mensaje de éxito jeje 

const realizarTransferencia = (userValidado, monto, usuarioDestino) => {
    return new Promise((resolve, reject) => {
        console.log(`Realizando transferencia de ${monto}$ hacia la cuenta con CBU: ${usuarioDestino.cbu} desde la cuenta con CBU: ${userValidado.cbu}`.yellow)
        setTimeout(() => {
            userValidado.saldo = - monto
            usuarioDestino.saldo += monto
            resolve("Transferencia realizada con éxito".green)
        }, 10000)
    })
}

// Función validarSaldo, la cual recibe 2 parametros, userValidado y monto
// Retorna un objeto de tipo Promesa, dentro del ejecutor se tiene un console.log explicativo
// Luego se utiliza un setTimeout para simular una operación asincronica, con un tiempo de 5 segundos
// Dentro del bloque del setTimeOut se tiene evalua la condicion que usuarioAValidar.saldo sea mayor o igual al monto
// Si es mayor o igual se ejecuta el resolve con un mensaje de éxito
// Si es menor se ejecuta el reject con un mensaje de error


const validarSaldo = ((usuarioAValidar, monto) => {
    return new Promise((resolve, reject) => {
        console.log(`Validando que saldo de la cuenta con CBU: ${usuarioAValidar.cbu} sea superior o igual al monto de ${monto}$` .yellow)
        setTimeout(() => {
            if (usuarioAValidar.saldo >= monto) {
                resolve("El saldo es suficiente para realizar la transferencia".green)
            } else {
                reject("Saldo insuficiente para realizar la transferencia".red)
            }
        }, 5000)
    })
})

// Función procesarOperacionDeTransferencia, la cual recibe 3 parametros: usuarioAValidar, monto, y usuarioDestino
// Dentro del bloque de la función, se ejecuta a la función validarSaldo, la cual recibira a usuarioAValidar y monto como parametros
// Dado que el metodo validarSaldo devuelve un obj Promesa, utilizamos el metodo then para que en caso de que la promesa se devuelva cumplida
// Se ejecute un console. log y la funcion realizarTransferencia, la cual recibira los mismos tres parametros anteriores
// Luego se tiene otro .then el cual se ejecuta en caso de que la anterior promesa se cumpla, y imprime su console.log
// Después se tiene el .catch, que se ejecuta en caso de que alguna promesa no se cumpla, y imprime su console.log
// Y finalmente se tiene el .finally como se detalladaba en el enunciado.

const procesarOperacionDeTransferencia = (usuarioAValidar, monto, usuarioDestino) => {

    validarSaldo(usuarioAValidar, monto)
        .then((res) => {
            console.log(res)
            return realizarTransferencia(usuarioAValidar, monto, usuarioDestino)
        })
        .then((res => {
            console.log(res)
        }))
        .catch((err) => {
            console.log(err)
        })
        .finally(() => {
            console.log("Operación finalizada".yellow)
        })
}

function separador () {
    console.log("-----------------------------------------------------")
}

separador()
console.log("Probando transferencia con saldo positivo..." .yellow)
// Ejecutamos la función procesarOperacionDeTransferencia y le pasamos los parámetros correspondientes
// Se implementa un setTimeOut luego para demostrar los dos ejemplos, el primero con saldo positivo
// Y el segundo en saldo negativo.
procesarOperacionDeTransferencia(cuentas[0], 5000, cuentas[1])
setTimeout(() => {
    separador()
    console.log("Probando transferencia con saldo negativo..." .yellow)
    procesarOperacionDeTransferencia(cuentas[2], 10000, cuentas[1])
}, 16000)