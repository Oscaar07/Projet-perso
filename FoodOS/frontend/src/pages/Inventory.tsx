import { useFoods } from "../hooks/useFoods"
import { FoodList } from "../components/FoodList"
import { getExpirationStatus } from "../utils/expiration"
import { FoodCard } from "../components/FoodCard"

export function Inventory (){
    const { foods, loading, error, deleteFood} = useFoods()

    if(loading) return <p>Chargement...</p>
    if (error) return <p>Error : {error}</p>
    const urgentFoods = foods.filter(f => ['urgent', 'expired'].includes(getExpirationStatus(f.expirationDate)))
    return (
        <div>
            {urgentFoods.length > 0 && (
                <section>
                    <h2>À utiliser bientôt</h2>
                    {urgentFoods.map(food => (
                        <FoodCard key={food.id} food={food} onDelete={deleteFood} />
                    ))}
                </section>
            )}
            <FoodList foods={foods} onDelete={deleteFood} />
        </div>
    )
}
