import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  tasks: [],
  currentTask: null,
  isLoading: false,
  error: null,
  filter: {
    status: null,
    priority: null,
    assignedTo: null,
    sprintId: null,
  },
  displayMode: 'board', // board, list, calendar
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setTasks: (state, action) => {
      state.tasks = action.payload;
    },
    setCurrentTask: (state, action) => {
      state.currentTask = action.payload;
    },
    addTask: (state, action) => {
      state.tasks.push(action.payload);
    },
    updateTask: (state, action) => {
      const index = state.tasks.findIndex((t) => t._id === action.payload._id);
      if (index !== -1) {
        state.tasks[index] = action.payload;
      }
      if (state.currentTask?._id === action.payload._id) {
        state.currentTask = action.payload;
      }
    },
    updateTaskStatus: (state, action) => {
      const { taskId, status } = action.payload;
      const task = state.tasks.find((t) => t._id === taskId);
      if (task) {
        task.status = status;
      }
      if (state.currentTask?._id === taskId) {
        state.currentTask.status = status;
      }
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((t) => t._id !== action.payload);
    },
    reorderTasks: (state, action) => {
      state.tasks = action.payload;
    },
    addComment: (state, action) => {
      const { taskId, comment } = action.payload;
      const task = state.tasks.find((t) => t._id === taskId);
      if (task) {
        task.comments.push(comment);
      }
      if (state.currentTask?._id === taskId) {
        state.currentTask.comments.push(comment);
      }
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setFilter: (state, action) => {
      state.filter = { ...state.filter, ...action.payload };
    },
    setDisplayMode: (state, action) => {
      state.displayMode = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setTasks,
  setCurrentTask,
  addTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
  reorderTasks,
  addComment,
  setLoading,
  setError,
  setFilter,
  setDisplayMode,
  clearError,
} = taskSlice.actions;
export default taskSlice.reducer;
