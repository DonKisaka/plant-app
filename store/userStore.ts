import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";


interface UserStore {
    hasFinishedOnboarding: boolean;
    toggleOnboarding: () => void;
};

export const useUserStore = create(persist<UserStore>((set) => ({
    hasFinishedOnboarding: false,
    toggleOnboarding: () => {
        set((state) => {
            return {
                ...state,
                hasFinishedOnboarding: !state.hasFinishedOnboarding,
            }
        })
    }
}), 
{
    name: "plantly-user-store",
    storage: createJSONStorage(() => AsyncStorage),  
}),
);