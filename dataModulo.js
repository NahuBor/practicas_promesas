const {productos} = require('./mercadoRestringido.js')
const {cuentas} = require('./cuentaBancaria.js')
const {alumno, alumnoSaldoNegativo} = require('./instituto.js')

// Modulo implementando para las pruebas con datos de ejemplos y simpliicar las cositas xD

module.exports = {cuentas, productos, alumno, alumnoSaldoNegativo}