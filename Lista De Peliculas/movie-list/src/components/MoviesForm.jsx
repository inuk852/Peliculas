import { useState } from "react"

export default function MovieForm({onAdd}) {
    const [name, setName] = useState('')
    const [year, setYear] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault()
        if(!name || !year) return(alert('Rellena todos los campos'))
        onAdd({name: name, year: year})
        setName('')
        setYear('')
    }

    return(
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="name" onChange={(e) => setName(e.target.value)}/>
            <input type="text" placeholder="year" onChange={(e) => setYear(e.target.value)}/>
            <button type="submit">Agregar</button>
        </form>
    )
}