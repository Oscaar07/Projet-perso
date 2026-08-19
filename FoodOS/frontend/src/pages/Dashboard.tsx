import { useFoods } from "../hooks/useFoods"
import { getExpirationStatus } from "../utils/expiration"

export function Dashboard() {
    const { foods, loading, error } = useFoods()

    if (loading) return <p>Chargement...</p>
    if (error) return <p>Erreur : {error}</p>

    const total = foods.length
    const expired = foods.filter(f => getExpirationStatus(f.expirationDate) === 'expired').length
    const urgent = foods.filter(f => getExpirationStatus(f.expirationDate) === 'urgent').length

    return (
        <div>
            <h2 className="text-xl font-bold mb-4">Tableau de bord</h2>
            <div className="grid grid-cols-3 gap-4">
                <div className="bg-white p-6 rounded-lg shadow">
                    <p className="text-sm text-gray-500">Total aliments</p>
                    <p className="text-3xl font-bold">{total}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                    <p className="text-sm text-gray-500">Expirés</p>
                    <p className="text-3xl font-bold text-red-600">{expired}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                    <p className="text-sm text-gray-500">Urgents</p>
                    <p className="text-3xl font-bold text-orange-600">{urgent}</p>
                </div>
            </div>
        </div>
    )
}
