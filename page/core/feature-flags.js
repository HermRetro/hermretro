import { createContext, useContext } from '#sdk'

// Controls contributed to other pages follow the same effective flags as navigation.
export const FeatureFlags = createContext(new Set())
export const useFlag = name => useContext(FeatureFlags).has(name)
