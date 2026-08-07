import { useState, useEffect, useCallback } from 'react'
import { api } from '../api'
import type { Food } from '../types'

export function useFoods() {

    const [foods, setFoods] = useState<Food[]> ([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null> (null)

    const fetchFoods = useCallback(() => {
        api.get('/foods')
        .then((res)=>setFoods(res.data))
        .catch((err)=> setError(err.message))
        .finally(()=>setLoading(false))
    }, [])

    const deleteFood = useCallback((id : string) => {
        api.delete(`/foods/${id}`).then(()=> fetchFoods())
    }, [fetchFoods])

    const addFood = useCallback((data: Omit<Food, 'id' | 'createdAt' | 'updatedAt'>) => {
        api.post(`/foods`, data).then(()=> fetchFoods())
    }, [fetchFoods])

    const updateFood = useCallback((id : string, data: Omit<Food, 'id' | 'createdAt' | 'updatedAt'>) => {
        api.patch(`/foods/${id}`, data).then(()=> fetchFoods())
    }, [fetchFoods])


    useEffect(() => {
        fetchFoods()
    }, [fetchFoods])

    return {foods, loading, error, deleteFood, addFood, updateFood}
}