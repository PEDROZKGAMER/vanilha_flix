import { useState } from "react";
import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }) {
    const [logado, setLogado] = useState(false);

    const login = () => {
        setLogado(true);
    };

    const logout = () => {
        setLogado(false);
    };

    return (
        <AuthContext.Provider value={{ logado, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}