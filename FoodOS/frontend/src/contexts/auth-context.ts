import { createContext } from "react";

export type AuthContextType = {
    isAuthenticated: boolean;
    error: string;
    login: (email: string, password: string) => Promise<boolean>;
    register: (email: string, password: string) => Promise<boolean>;
    logout: () => void;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
