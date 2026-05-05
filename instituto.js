const colors = require('colors')

// instanciamos dos objetos simulando ser "tipo" alumnos, uno con correlativas aprobadas y otro con correlativas no aprobadas


const alumno = {
    nombre: 'Nahuelitooo',
    edad: '26',
    inscriptoAMaterias: ['Ing de Software', 'Backend', 'Desarrollo en la Nube', 'Frontend'],
    debeCorrelativa: false
}

const alumnoSaldoNegativo = {
    nombre: 'Willy Wonka',
    edad: '45',
    inscriptoAMaterias: ['Ing de Software', 'Backend', 'Desarrollo en la Nube', 'Frontend'],
    debeCorrelativa: true
}


// función  validarCorrelativas el cual recibe como parametro un objeto alumno, y retorna una promesa
// dentro del ejecutor se tiene un console.log de forma explicativa
// luego se invoca un setTimeout para simular una operación asincronica, con un tiempo de 2 segundos
// luego se evalua si la propiedad de debeCorrelativa del alumno sea true o false
// si es true se ejecuta el resolve con un mensaje de éxito
// si es false se ejecuta el reject con un mensaje de error

const validarCorrelativas = (alumno) => {
    console.log("Estamo validando las correlativas del alumno" .yellow)
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            !alumno.debeCorrelativa ? resolve(`El alumno ${alumno.nombre} no debe correlativas` .green) : reject(`El alumno ${alumno.nombre} debe correlativas` .red)
        }, 2000)
    })
}

// función inscribirseAMateria, el cual recibe un alumno y la materia y retorna una promesa
// dentro del ejecutor se tiene un console.log de forma explicativa
// luego invocamos un setTimeout, y dentro de el añadimos al array la materia al array de inscriptoAMaterias
// luego se ejecuta el resolve con un mensaje de éxito


const inscribirseAMateria = (alumno, materia) => {
    return new Promise((resolve, reject) => {
        console.log("Estamos inscribiendo al alumno a la materia, aguarde" .yellow)
        setTimeout(() => {
            alumno.inscriptoAMaterias.push(materia) 
            resolve(`La materia ${materia} fue agregada de forma exitosa al alumno ${alumno.nombre}` .green)
        }, 5000)
    })
}


// función procesarInscripcion, el cual recibe un alumno y una materia 
// se ejecuta el metodo validarCorrelativas, el cual recibe como parametro a alumno, ya previamente mencionado
// luego se ejecuta el metodo .then en caso de que la promesa que retorna el metodo validarCorrelativas sea cumplida
// el cual recibe el resolve y ejecuta el console.log con los datos de este mismo
// luego se devuelve el metodo inscribirseAMateria, el cual recibe como parametro a alumno y la materia
// en caso de que la promesa que retorna el metodo inscribirseAMateria sea cumplida se ejecuta el sig .then
// y este toma los datos pasados del resolve, y imprime esto en un console.log
// luego tenemos otro console.log explicativo, y se imprime el array actualizado de inscriptoAMaterias del alumno
// se tiene también un catch, para atrapar los errores en caso que alguna de las promesas no se cumpla con su console.log 
// y por ultimo el finally para imprimir que el proceso ha finalizado

const procesarInscripcion = async (alumno, materia) => {
    validarCorrelativas(alumno)
    .then((res) => {
        console.log(res)
        return inscribirseAMateria(alumno, materia)
    })
    .then((res) => {
        console.log(res)
        console.log("El listado del usuario actualizado con sus materias es:" .yellow)
        console.log(alumno.inscriptoAMaterias)
        console.log("")
    })
    .catch((err) => {
        console.log(err)
    })
    .finally(() => {
        console.log("Ha finalizado la operación" .yellow)
    })


    // CODIGO IMPLEMENTANDO ASYNC Y AWAIT

    // try {
    //     const validacionCorrelativa = await validarCorrelativas(alumno)
    //     console.log(validacionCorrelativa)
    //     const inscripcion = await inscribirseAMateria(alumno, materia)
    //     console.log(inscripcion)
    // } catch (err) {
    //     console.log(err)
    // }
    // finally {
    //     console.log("Ha finalizado la operación" .yellow)
    // }

    //

}


function separadorBarra () {
    return console.log("/////////////////////////////////////////")
}

console.log("----------- Ejecutando flujo con alumno sin correlativas adeudedadas -----------" .yellow)
separadorBarra()
procesarInscripcion(alumno, 'Algebra A')
setTimeout(() => {
    separadorBarra()
    console.log("----------- Ejecutando flujo con alumno con correlativas adeudadas -----------" .yellow)
    procesarInscripcion(alumnoSaldoNegativo, 'Algebra A')
}, 8000)