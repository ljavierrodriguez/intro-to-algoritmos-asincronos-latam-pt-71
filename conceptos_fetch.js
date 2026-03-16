/* Funcion Fetch */
/* 
let url = "http://api.domain.com/data"
let opciones = {
    method: 'GET', // GET, POST, PUT, DELETE
    body: datos_en_string, // POST, PUT
    headers: {
        'Content-Type': 'application/json'
    }
}

fetch(url, opciones) // la promesa es ejecutada
    .then((response) => {
        // obtenemos la respuesta de la peticion
    })
    .then((datosRecibidos) => {
        // nos permite manipular los datos recibidos    
    })
    .catch((error) => {
        // aqui podemos informar o ver el error ocurrido    
    })

    fetch(url, opciones)
        .then((response) => {}) // respuesta del servidor
        .then((datos) => {}) // los datos consultados
        .catch((error) => {}) // error manejado al recibir la respuesta




*/

fetch('https://jsonplaceholder.typicode.com/users', {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json'
    }
})
.then((response) => {
    console.log(response)

    if(response.status === 401) throw Error('Debe iniciar sesion para poder ver los datos')
    if(response.status === 404) throw Error('La Pagina no existe')
    return response.json()
})
.then((datos) => {
    console.log(datos)
})
.catch((error) => {
    console.log('Error: ' + error.message)
})
.finally(() => {
    console.log('Fin de consulta de datos')
})