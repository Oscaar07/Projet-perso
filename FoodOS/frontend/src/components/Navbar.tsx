import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/useAuth"

export function NavBar() {

    const {isAuthenticated, logout} = useAuth()
    const navigate = useNavigate()

    function handleLogout() {
        logout()
        navigate('/connexion')
    }

    return(
        <nav>
            <Link to="/">Inventaire</Link>
            <Link to="/ajouter">Ajouter un aliment</Link>
            <Link to="/tableau-de-bord">Tableau de bord</Link>
            
            {isAuthenticated ? (
                <button onClick={handleLogout}>Deconnexion</button>
            ): <>
            
            <Link to="/connexion">Connexion</Link>
            <Link to="/inscription">Inscription</Link>
            
            </>}
        </nav>
    )
}
