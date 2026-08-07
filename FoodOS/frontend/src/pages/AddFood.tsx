import { useNavigate } from "react-router-dom"
import { useFoods } from "../hooks/useFoods"
import { useState } from "react"

export function AddFood() {

    const { addFood } = useFoods()
    const navigate = useNavigate()
    const [name, setName] = useState('')
    const [quantity, setQuantity] = useState(1)
    const [category, setCategory] = useState('')
    const [expirationDate, setExpirationDate] = useState('')
    
    async function handleSubmit(e : React.FormEvent) {
        e.preventDefault()
        await addFood({ name, quantity, category, expirationDate })
        navigate('/')
    }

    return(
        <form onSubmit={handleSubmit}>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="name"/>
            <input type = "number" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} />
            <input value={category} onChange={(e) => setCategory(e.target.value)} />
            <input type = "date" value={expirationDate} onChange={(e) => setExpirationDate(e.target.value)} />
            <button type="submit">Ajouter</button>
        </form>
    )
}   