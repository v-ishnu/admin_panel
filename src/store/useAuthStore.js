import { create } from 'zustand'

export const useAuthStore = create((set) => ({
  verifyData: null,
  setVerifyData: (data) => set({ verifyData: data }),
}))
