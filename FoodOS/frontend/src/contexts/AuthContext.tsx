import { useCallback, useState } from "react";
import type { ReactNode } from "react";
import type { AuthResponse } from "../types";
import { api } from "../api";
import { isAxiosError } from "axios";
import { AuthContext } from "./auth-context";

export function AuthProvider({children} : {children: ReactNode}) {
    const [isAuthenticated, setAuthenticated] = useState(() => !!localStorage.getItem('foodos_token'));
    const [error, setError] = useState('');

    const login = useCallback(async (email: string, password: string) => {
        setError('')
        try {
            const res = await api.post<AuthResponse>('/auth/login', { email, password })
            localStorage.setItem('foodos_token', res.data.accessToken)
            setAuthenticated(true)
            return true                        
        } catch (err) {
            if (isAxiosError(err) && err.response?.status === 401) {
                setError('Identifiants incorrects')
            } else {
                console.error(err)
                setError('Service indisponible : verifie que le backend tourne')
            }
            return false
        }
    }, [])

    const register = useCallback(async (email: string, password: string) => {
        setError('')
        try {
            const res = await api.post<AuthResponse>('/auth/register', { email, password })
            localStorage.setItem('foodos_token', res.data.accessToken)
            setAuthenticated(true)
            return true                        
        } catch (err) {
            if (isAxiosError(err) && err.response?.status === 409) {
                setError('Email deja utilise')
            } else {
                console.error(err)
                setError('Service indisponible : verifie que le backend tourne')
            }
            return false
        }
    }, [])    

    const logout = useCallback(() => {
        setAuthenticated(false)
        localStorage.removeItem('foodos_token')
    }, [])

    return (
        <AuthContext.Provider value={{ isAuthenticated, error, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
