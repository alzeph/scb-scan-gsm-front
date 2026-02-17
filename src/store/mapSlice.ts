// store/mapSlice.ts
import { createSlice } from '@reduxjs/toolkit'

interface MapState {
  showFlightPlan: boolean
}

const initialState: MapState = {
  showFlightPlan: false,
}

const mapSlice = createSlice({
  name: 'map',
  initialState,
  reducers: {
    toggleFlightPlan(state) {
      state.showFlightPlan = !state.showFlightPlan
    },
    setFlightPlan(state, action: { payload: boolean }) {
      state.showFlightPlan = action.payload
    },
  },
})

export const { toggleFlightPlan, setFlightPlan } = mapSlice.actions
export const mapReducer = mapSlice.reducer
