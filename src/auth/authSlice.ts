import { createSlice } from '@reduxjs/toolkit'

export interface User {
  username: string
  email: string
  password: string
}

interface AuthState {
  user: User
  isRegister: boolean
  isLogin: boolean
  isLogout: boolean
  token: string | null
  role: string | null
}

/** Token rỗng / null không coi là đã đăng nhập (tránh lệch GuestRoute vs RequireAuth) */
export function hasValidToken(token: string | null | undefined): boolean {
  return typeof token === 'string' && token.length > 0
}

function readTokenFromStorage(): string | null {
  const t = localStorage.getItem('token')
  return hasValidToken(t) ? t : null
}

const initialState: AuthState = {
  user: {
    username: localStorage.getItem('username') ?? '',
    email: localStorage.getItem('email') ?? '',
    password: ''
  },
  isRegister: false,
  isLogin: false,
  isLogout: false,
  token: readTokenFromStorage(),
  role: localStorage.getItem('role')
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    register: (state, action) => {
      state.user = action.payload.user
      state.isRegister = true
    },
    login: (state, action) => {
      state.token = action.payload.token
      state.role = action.payload.role
      state.isLogin = true
      if (action.payload.user) {
        state.user = {
          username: action.payload.user.username,
          email: action.payload.user.email,
          password: ''
        }
      }

      localStorage.setItem('token', action.payload.token)
      localStorage.setItem('role', action.payload.role)
      if (action.payload.user) {
        localStorage.setItem('username', action.payload.user.username)
        localStorage.setItem('email', action.payload.user.email)
      }
    },
    logout: (state) => {
      state.token = null
      state.role = null
      state.isLogin = false
      state.isLogout = true
      state.user = { username: '', email: '', password: '' }

      localStorage.removeItem('token')
      localStorage.removeItem('role')
      localStorage.removeItem('username')
      localStorage.removeItem('email')
    }
  }
})

export const { login, logout, register } = authSlice.actions
export default authSlice.reducer