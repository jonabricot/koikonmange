import { create } from 'zustand/react'
import { persist } from 'zustand/middleware'

type AnonymousUser = {id: string, token: string}

type AppStoreState = { 
    user: AnonymousUser | null,
}

type AppStoreActions = {
    setUser: (user: AnonymousUser) => void, 
    resetUser: () => void,
}
type HydratationStoreState = { _hydrated: boolean }
type HydratationStoreActions = { _setHydrated: (value: boolean) => void }

type AppStore = AppStoreState & AppStoreActions & HydratationStoreState & HydratationStoreActions

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
        user: null,
        _hydrated: false,
        setUser: (user: AnonymousUser) => set({user}),
        resetUser: () => set({user: null}),
        _setHydrated: (value) => set({_hydrated: value})
    }),
    { name: 'app-storage', onRehydrateStorage: ({_setHydrated}) => { return () => _setHydrated(true) }},
  ),
)