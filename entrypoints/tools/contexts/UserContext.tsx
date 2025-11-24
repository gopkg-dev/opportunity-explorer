import React, { createContext, useContext, ReactNode } from 'react';
import { useGetUserContextQuery } from '@/api/graphql/generated/graphql-schema';

interface UserContextType {
    merchantId: string;
    marketplaceId: string;
    partnerAccountId?: string;
    loading: boolean;
    error?: Error;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUserContext = () => {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('useUserContext must be used within UserContextProvider');
    }
    return context;
};

interface UserContextProviderProps {
    children: ReactNode;
}

export const UserContextProvider: React.FC<UserContextProviderProps> = ({ children }) => {
    const [{ data, fetching, error }] = useGetUserContextQuery();

    const value: UserContextType = {
        merchantId: data?.userContext?.merchantId || '',
        marketplaceId: data?.userContext?.marketplaceSelection || '',
        partnerAccountId: data?.userContext?.partnerAccountId || undefined,
        loading: fetching,
        error: error ? new Error(error.message) : undefined
    };

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
};
