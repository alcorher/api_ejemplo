let tareas = [
    {id:1 , title: "Sacar al perro", completed: true},
    {id:2 , title: "Estudiar DI", completed: false},
    {id:3 , title: "Hacer Bizum a Andrés", completed: false}
]

export async function GET(request) {
    return new Response(
        JSON.stringify(tareas),
        {status: 200, headers: {'Content-Type': 'application/json'}}
    )   

}


export async function POST(request) {

    try {

        const body = await request.json()
        if (!body.tarea) {
            return new Response(
                JSON.stringify({message: "Falta el campo tarea"}),
                {status: 400, headers: {'Content-Type': 'application/json'}}
            )   
        }

        tareas.push({
            id: tareas.length + 1,
            title: body.tarea,
            completed: false
        })

        return new Response(
            JSON.stringify({message: "Tarea creada correctamente",
                nuevaLista: tareas
            }),
            {status: 201, headers: {'Content-Type': 'application/json'}}
        )

    } catch (error) {

        return new Response(
            JSON.stringify({message: "Error"}),
            {status: 400, headers: {'Content-Type': 'application/json'}}
        )

    }
}


export async function PUT(request) {

    try {

        const body = await request.json()
        if (!body.id) {
            return new Response(
                JSON.stringify({message: "Falta el campo id"}),
                {status: 400, headers: {'Content-Type': 'application/json'}}
            )   
        }

        const tareaIndex = tareas.findIndex(tarea => tarea.id === body.id)
        
        if (tareaIndex === -1) {
            return new Response(
                JSON.stringify({message: "Tarea no encontrada"}),
                {status: 404, headers: {'Content-Type': 'application/json'}}
            )
        }

        tareas[tareaIndex].completed = !tareas[tareaIndex].completed

        return new Response(
            JSON.stringify({
                message: "Tarea actualizada correctamente",
                tarea: tareas[tareaIndex]
            }),
            {status: 200, headers: {'Content-Type': 'application/json'}}
        )

    } catch (error) {

        return new Response(
            JSON.stringify({message: "Error al actualizar tarea"}),
            {status: 400, headers: {'Content-Type': 'application/json'}}
        )

    }
}


export async function DELETE(request) {

    try {

        const body = await request.json()
        if (!body.id) {
            return new Response(
                JSON.stringify({message: "Falta el campo id"}),
                {status: 400, headers: {'Content-Type': 'application/json'}}
            )   
        }

        const tareaIndex = tareas.findIndex(tarea => tarea.id === body.id)
        
        if (tareaIndex === -1) {
            return new Response(
                JSON.stringify({message: "Tarea no encontrada"}),
                {status: 404, headers: {'Content-Type': 'application/json'}}
            )
        }

        const tareaEliminada = tareas.splice(tareaIndex, 1)

        return new Response(
            JSON.stringify({
                message: "Tarea eliminada correctamente",
                tarea: tareaEliminada[0]
            }),
            {status: 200, headers: {'Content-Type': 'application/json'}}
        )

    } catch (error) {

        return new Response(
            JSON.stringify({message: "Error al eliminar tarea"}),
            {status: 400, headers: {'Content-Type': 'application/json'}}
        )

    }
}