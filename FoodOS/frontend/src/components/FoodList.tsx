import type { Food } from "../types";
import { FoodCard } from "./FoodCard";

export function FoodList( {foods, onDelete} : {foods : Food[]; onDelete : (id:string) => void} ) {
    return(
        <div>
            {foods.map((food) => <FoodCard key={food.id} food={food} onDelete={onDelete} />)}
        </div>
    )
}