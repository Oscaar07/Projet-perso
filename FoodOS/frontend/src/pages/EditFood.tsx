import { useNavigate, useParams } from "react-router-dom"
import { useFoods } from "../hooks/useFoods"
import { useState } from "react"
import type { Food } from "../types"

export function EditFood() {
    const { id } = useParams()
    const { foods, updateFood } = useFoods()
    const navigate = useNavigate()
    
    const food = foods.find((f) => f.id === id)
    if(!food) return <p>Chargement...</p>
    const foodId = food.id

    async function handleSave(data: Omit<Food, 'id' | 'createdAt' | 'updatedAt'>) {
        await updateFood(foodId, data)
        navigate('/')
    }
     return <EditFoodForm key={food.id} food={food} onSave={handleSave} />
}   

function EditFoodForm( {food, onSave} : {food:Food; onSave: (data: Omit<Food, 'id' | 'createdAt' | 'updatedAt'>) => void}) {
    const [name, setName] = useState(food.name)
    const [quantity, setQuantity] = useState(food.quantity)
    const [category, setCategory] = useState(food.category)
    const [expirationDate, setExpirationDate] = useState(food.expirationDate)

    async function handleSubmit(e : React.FormEvent) {
        e.preventDefault()
        await onSave ({ name, quantity, category, expirationDate})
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