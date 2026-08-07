import type { Food } from "../types";
import { ExpirationBadge } from "./ExpirationBadge";
import { Link } from "react-router-dom";

export function FoodCard( {food, onDelete} : {food : Food; onDelete : (id : string) => void} ) {
    return(
        <div>
            <span className="font-bold">{food.name}</span>
            <span className="font-bold">{food.quantity}</span>
            <span className="font-bold">{food.category}</span>
            <span className="font-bold">{food.expirationDate}</span>
            <ExpirationBadge expirationDate={food.expirationDate}></ExpirationBadge>
            <button onClick={() => onDelete(food.id)}>Supprimer</button>
            <Link to={`/modifier/${food.id}`}>Modifier</Link>
        </div>
    )
}