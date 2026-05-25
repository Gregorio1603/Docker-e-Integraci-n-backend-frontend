import { createSlice } from '@reduxjs/toolkit';

const goalsSlice = createSlice({
  name: 'goals',
  initialState: {
    items: []
  },
  reducers: {
    addGoal: (state, action) => {
      state.items.push(action.payload);
    },
    removeGoal: (state, action) => {
      state.items = state.items.filter(goal => goal.id !== action.payload);
    }
  }
});

export const { addGoal, removeGoal } = goalsSlice.actions;
export default goalsSlice.reducer;