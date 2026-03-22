// Đây là noi chưa các reducer  hoạt động  
import {configureStore} from '@reduxjs/toolkit'
import authSlice from '../auth/authSlice'
export const store = configureStore({
   reducer: {
    // name : hàm được tạo bằng hàm createSlice
       auth : authSlice
   }
})

// kiểu dữ liệu cho toàn bộ state
export type RootState = ReturnType<typeof store.getState>

// kiểu dispatch 
export type AppDispatch = typeof store.dispatch
