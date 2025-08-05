import { createContext } from "react";

export interface UserContextType{
    userId: string;
}

const UserContext = createContext<UserContextType | null>(null);

export default UserContext;