import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  teams: [],
  currentTeam: null,
  isLoading: false,
  error: null,
};

const teamSlice = createSlice({
  name: 'teams',
  initialState,
  reducers: {
    setTeams: (state, action) => {
      state.teams = action.payload;
    },
    setCurrentTeam: (state, action) => {
      state.currentTeam = action.payload;
    },
    addTeam: (state, action) => {
      state.teams.push(action.payload);
    },
    updateTeam: (state, action) => {
      const index = state.teams.findIndex((t) => t._id === action.payload._id);
      if (index !== -1) {
        state.teams[index] = action.payload;
      }
      if (state.currentTeam?._id === action.payload._id) {
        state.currentTeam = action.payload;
      }
    },
    deleteTeam: (state, action) => {
      state.teams = state.teams.filter((t) => t._id !== action.payload);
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

export const { setTeams, setCurrentTeam, addTeam, updateTeam, deleteTeam, setLoading, setError, clearError } =
  teamSlice.actions;
export default teamSlice.reducer;
