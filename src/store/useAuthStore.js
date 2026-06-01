
import { create } from 'zustand'

export const useAuthStore = create((set) => ({
  isAuthenticated: false,
  user: null,
  
  // Dummy Login Function 
  login: (userData) => set({ isAuthenticated: true, user: userData }),
  
  // Logout Function
  logout: () => set({ isAuthenticated: false, user: null }),
}))