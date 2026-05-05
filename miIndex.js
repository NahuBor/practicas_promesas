const {procesarInscripcion} = require('./instituto.js')
const {procesarOperacionDeTransferencia} = require('./cuentaBancaria.js')
const {procesarOperacionDeVenta} = require('./mercadoRestringido.js')
const {alumno, alumnoSaldoNegativo, cuentas, productos} = require('./dataModulo.js')

console.log("Probando transferencia con saldo positivo..." .yellow)
procesarOperacionDeTransferencia(cuentas[0], 5000, cuentas[1])
setTimeout(() => {
    console.log("------ Probando flujo de transferencia con saldo negativo ------" .yellow)
    procesarOperacionDeTransferencia(cuentas[2], 10000, cuentas[1])
}, 16000)


setTimeout(() => {
    console.log("----------- Ejecutando flujo con alumno sin correlativas adeudedadas -----------" .yellow)
   procesarInscripcion(alumno, 'Algebra A')
}, 22000)
setTimeout(() => {
    console.log("----------- Ejecutando flujo con alumno con correlativas adeudadas -----------" .yellow)
    procesarInscripcion(alumnoSaldoNegativo, 'Algebra A')
}, 30000)


setTimeout(() => {
console.log("----------- Ejecutando flujo con un producto disponible en stock -----------" .yellow)
procesarOperacionDeVenta('Alfajor Jorgito de Chocolate', productos, 3)
}, 33000)
setTimeout(() => {
    console.log("----------- Ejecutando flujo con un producto no disponible en stock -----------" .yellow)
    procesarOperacionDeVenta('Don Satur', productos, 1)
}, 41000)
setTimeout(() => {
    console.log("----------- Ejecutando flujo sin tinta suficiente para imprimir la etiqueta -----------" .yellow)
    procesarOperacionDeVenta('Arroz', productos, 1)
}, 45000)
