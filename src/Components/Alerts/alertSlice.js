import { createSlice } from '@reduxjs/toolkit'

export const alertSlice = createSlice({
  name: 'counter',
  initialState: {    
    alertData : [],
  },
  reducers: {
    addAlerts(state, action){
        state.alertData = [...state.alertData,action.payload]
    },
    removeAlert(state,action){
      const alerts = state.alertData
      const FilteredAlerts = alerts.filter((item)=>item.id!==action.payload.id)
      state.alertData = [...FilteredAlerts]
    },
    clearAllAlerts(state){
       state.alertData = []
    }
  },
})

// Action creators are generated for each case reducer function
export const { addAlerts, removeAlert, clearAllAlerts } = alertSlice.actions

export default alertSlice.reducer