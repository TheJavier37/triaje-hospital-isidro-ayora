// src/context/RoleContext.tsx

import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { DEMO_USERS } from '../types/auth';
import type { UserRole, UserSession } from '../types/auth';

interface RoleContextValue {
    currentUser: UserSession | null;
    loginAs: (role: UserRole) => void;
    switchRole: (role: UserRole) => void;
    logout: () => void;
}

const RoleContext = createContext<RoleContextValue | undefined>(undefined);

interface RoleProviderProps {
    children: ReactNode;
}

export function RoleProvider({ children }: RoleProviderProps) {
    const [currentUser, setCurrentUser] = useState<UserSession | null>(null);

    const loginAs = (role: UserRole) => {
        setCurrentUser(DEMO_USERS[role]);
    };

    const switchRole = (role: UserRole) => {
        setCurrentUser(DEMO_USERS[role]);
    };

    const logout = () => {
        setCurrentUser(null);
    };

    return (
        <RoleContext.Provider value={{ currentUser, loginAs, switchRole, logout }}>
        {children}
        </RoleContext.Provider>
    );
}

export function useRole(): RoleContextValue {
    const context = useContext(RoleContext);
    if (!context) {
        throw new Error('useRole debe usarse dentro de un RoleProvider');
    }
    return context;
}