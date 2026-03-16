import React, { useEffect, useState } from 'react'

const App = () => {

    const [users, setUsers] = useState([])

    const [user1, setUser1] = useState(null)
    const [user2, setUser2] = useState(null)
    const [user3, setUser3] = useState(null)

    useEffect(() => {
        obtenerDatosAsync()
        obtenerDatosUsuarios()
    }, [])

    const obtenerDatos = () => {
        fetch('https://jsonplaceholder.typicode.com/users', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        })
            .then((response) => {
                console.log(response)

                if (response.status === 401) throw Error('Debe iniciar sesion para poder ver los datos')
                if (response.status === 404) throw Error('La Pagina no existe')
                return response.json()
            })
            .then((datos) => {
                console.log(datos)
                setUsers(datos)
            })
            .catch((error) => {
                console.log('Error: ' + error.message)
            })
            .finally(() => {
                console.log('Fin de consulta de datos')
            })
    }

    const obtenerDatosAsync = async () => {
        try {

            const response = await fetch('https://jsonplaceholder.typicode.com/users', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            })

            console.log(response)

            if (response.status === 401) throw Error('Debe iniciar sesion para poder ver los datos')
            if (response.status === 404) throw Error('La Pagina no existe')

            const datos = await response.json()

            console.log(datos)

            setUsers(datos)

        } catch (error) {
            console.log(error.message)
        } finally {
            console.log("Fin de Consulta de Datos")
        }
    }

    const obtenerDatosUsuarios = async () => {
        // Consultados los datos en el servidor (API)
        const [response1, response2, response3] = await Promise.all([
            fetch('https://jsonplaceholder.typicode.com/users/1'),
            fetch('https://jsonplaceholder.typicode.com/users/2'),
            fetch('https://jsonplaceholder.typicode.com/users/3'),
        ])

        console.log(response1)
        console.log(response2)
        console.log(response3)

        // Convertimos los datos en Json para poder manipularlos
        const [datos1, datos2, datos3] = await Promise.all([
            response1.json(),
            response2.json(),
            response3.json(),
        ]) 

        console.log(datos1)
        console.log(datos2)
        console.log(datos3)

        // Guardamos los datos en el estado del componente para poder manipularlos
        setUser1(datos1)
        setUser2(datos2)
        setUser3(datos3)


    }

    return (
        <div>
            <button onClick={() => {
                obtenerDatos()
            }}>Consultar Datos</button>

            <ul className="list-group">
                {
                    users.map((item) => {
                        return (
                            <li key={item.id} className='list-group-item'>{item?.name}</li>
                        )
                    })
                }
            </ul>

        </div>
    )
}

export default App