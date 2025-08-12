import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: JSON.parse(localStorage.getItem('user')) || null, // Marked change: Load user from localStorage
  token: localStorage.getItem('token') || null,
  error: null,
  loading: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Marked change: This action is for setting the user from localStorage
    setUserFromLocalStorage: (state) => {
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        state.user = JSON.parse(savedUser);
      }
    },
    setUser: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.error = null;
      // Marked change: Save user and token to localStorage after setting them in the state
      localStorage.setItem('user', JSON.stringify(action.payload.user));
      localStorage.setItem('token', action.payload.token);
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem('user'); // Marked change: Remove user data from localStorage
      localStorage.removeItem('token');
      localStorage.removeItem('refresh');
    },
  },
});

export const { setUser, setError, clearError, logout, setUserFromLocalStorage } = authSlice.actions;
export default authSlice.reducer;
