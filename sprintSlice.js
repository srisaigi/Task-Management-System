import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  sprints: [],
  currentSprint: null,
  isLoading: false,
  error: null,
  burndownData: null,
};

const sprintSlice = createSlice({
  name: 'sprints',
  initialState,
  reducers: {
    setSprints: (state, action) => {
      state.sprints = action.payload;
    },
    setCurrentSprint: (state, action) => {
      state.currentSprint = action.payload;
    },
    addSprint: (state, action) => {
      state.sprints.push(action.payload);
    },
    updateSprint: (state, action) => {
      const index = state.sprints.findIndex((s) => s._id === action.payload._id);
      if (index !== -1) {
        state.sprints[index] = action.payload;
      }
      if (state.currentSprint?._id === action.payload._id) {
        state.currentSprint = action.payload;
      }
    },
    deleteSprint: (state, action) => {
      state.sprints = state.sprints.filter((s) => s._id !== action.payload);
    },
    setBurndownData: (state, action) => {
      state.burndownData = action.payload;
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setSprints,
  setCurrentSprint,
  addSprint,
  updateSprint,
  deleteSprint,
  setBurndownData,
  setLoading,
  setError,
  clearError,
} = sprintSlice.actions;
export default sprintSlice.reducer;
