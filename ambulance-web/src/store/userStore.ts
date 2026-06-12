import { create } from 'zustand'

interface UserState {
  token: string | null
  userInfo: any | null
  setToken: (token: string) => void
  setUserInfo: (info: any) => void
  logout: () => void
}

const useUserStore = create<UserState>((set) => ({
  token: localStorage.getItem('token'),
  userInfo: null,
  setToken: (token: string) => {
    localStorage.setItem('token', token)
    set({ token })
  },
  setUserInfo: (info: any) => set({ userInfo: info }),
  logout: () => {
    localStorage.removeItem('token')
    set({ token: null, userInfo: null })
  }
}))

export default useUserStore
