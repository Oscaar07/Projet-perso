import { useState, useEffect } from 'react'
import { api } from './api'

function App() {
  interface Food {
    id: string
    name: string
    expirationDate: string
    quantity: number
    category : string
  }

    const [foods, setFoods] = useState<Food[]> ([])

    useEffect(() => {
      api.get('/foods').then((res) => setFoods(res.data))
    }, [])

    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">FoodOS</h1>
        <p className="text-gray-600 mb-4">Réduisons le gaspillage alimentaire.</p>
        {foods.length === 0 ? (
          <p className="text-gray-400">Aucun aliment dans l'inventaire.</p>
        ) : (
          <ul className="space-y-2">
            {foods.map((food) => (
              <li key={food.id} className="bg-white p-4 rounded shadow flex justify-between">
                <span className="font-medium">{food.name}</span>
                <span className="text-sm text-gray-500">
                  Expire le : {food.expirationDate}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }

  export default App