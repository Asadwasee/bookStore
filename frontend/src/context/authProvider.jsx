import { createContext, useContext, useState } from "react";

export const AuthContext = createContext();
export default function AuthProvider({ children }) {
    const initialAutUser = localStorage.getItem("Users");
    const [authUser, setAuthUser] = useState(initialAutUser ? JSON.parse(initialAutUser) : undefined);
    return(
        <AuthContext.Provider value={[authUser, setAuthUser]}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext);