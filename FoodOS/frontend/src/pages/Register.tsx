import { useNavigate } from "react-router-dom"
import { useState } from "react"
import { useAuth } from "../contexts/useAuth"

export function Register() {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const {register, error} = useAuth()
    const navigate = useNavigate()

    async function handleSubmit(e : React.FormEvent) {
        e.preventDefault()
        const ok = await register(email, password)
        if(ok) navigate('/')
    }

    return(
        <form onSubmit={handleSubmit}>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email"/>
            <input type = "password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password"/>
            {error && <p>{error}</p>}
            <button type="submit">S'inscrire</button>
        </form>
    )
}