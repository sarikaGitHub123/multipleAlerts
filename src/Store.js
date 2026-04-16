import { configureStore } from '@reduxjs/toolkit'
import  alertSlice  from './Components/Alerts/alertSlice'

export default configureStore({
  reducer: {
    alertReducer:alertSlice,
  },
})

