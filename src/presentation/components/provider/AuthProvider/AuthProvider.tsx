import React, { useCallback, useMemo } from "react"
import { Api, type TokenObtainPairRequest, type User } from "@infrastructure/api"
import { useMutation, useQuery } from "@tanstack/react-query";
import { BASE_URL } from "@domain/models";
import { useAsyncTask } from "@hooks/useAsync";


type AuthContextType = {
    isLoading: boolean;
    user?: User;
    isAuthenticated: boolean;
    login: ({ email, password }: TokenObtainPairRequest) => Promise<void>;
    logout: () => void;
}
export const AuthContext = React.createContext<AuthContextType>({} as AuthContextType);

export interface AuthProviderProps {
    children: React.ReactNode
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
    const [isLoading, setIsLoading] = React.useState(true);
    const [isAuthenticated, setIsAuthenticated] = React.useState(false);
    const [user, setUser] = React.useState<User | undefined>(undefined);

    const proxy = useMemo<Api<string>>(() => {
        return new Api<string>({
            baseURL: BASE_URL,
            withCredentials: true,
            secure: true
        });
    }, [])

    const checkQuery = useQuery({
        queryKey: ['check'],
        queryFn: async () => {
            const response = await proxy.api.sessionCheckRetrieve()
            return response.data
        },
        retry: false,
        enabled: false,
    })

    const loginMutation = useMutation({
        mutationFn: async (credentials: TokenObtainPairRequest) => {
            const response = await proxy.api.tokenCreate(credentials)
            return response
        },
        onSuccess: async (response) => {
            setUser(response.data)
            setIsAuthenticated(true)
        }
    })

    const login = useCallback(async (credentials: TokenObtainPairRequest) => {
        setIsLoading(true)
        await loginMutation.mutateAsync(credentials)
        setIsLoading(false)
    }, [loginMutation])

    const logout = useCallback(() => {
        setUser(undefined)
        setIsAuthenticated(false)
    }, [])

    useAsyncTask(async () => {
        setIsLoading(false)
        if (!isAuthenticated) {
            try {
                await checkQuery.refetch();
                setIsAuthenticated(true)
                setUser(checkQuery.data)
            } catch (error) {
                setIsAuthenticated(false)
            }
        }
        setIsLoading(true)
    }, [isAuthenticated, user])

    return (
        <AuthContext.Provider
            value={
                {
                    isLoading,
                    user,
                    isAuthenticated,
                    login,
                    logout
                }}>
            {children}
        </AuthContext.Provider>
    )

}

export default AuthProvider
