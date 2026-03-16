const obtenerDatos = new Promise((resolve, reject) => {
    if (1 === 2) {
        resolve('Son iguales')
    } else {
        reject('No son iguales')
    }
})

obtenerDatos.then((datos) => { // la promesa se ejecuta correctamente
    console.log(datos)
})
    .catch((error) => { // la promesa ha fallado en la tarea a realizar
        console.log(error)
    })

console.log(obtenerDatos)

function obtenerDatos2(){
    const datos = "datos de la api"//pedirDatosAPI()
    console.log(datos)
}

obtenerDatos2()
console.log("Fin del programa")