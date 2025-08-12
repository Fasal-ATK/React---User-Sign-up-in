import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  admin: null, 
  token: localStorage.getItem('adminToken') || null,  
  users: [],  
  loading: false,
  error: null,
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    setAdminData: (state, action) => {
      state.admin = action.payload.admin; 
      state.token = action.payload.token;
      state.error = null;
    },

    setUsers: (state, action) => {
      state.users = action.payload.users || []; // Ensure users is always an array
    },

    setError: (state, action) => {
      state.error = action.payload || 'An unknown error occurred.'; // Handle null/undefined payload
    },

    clearError: (state) => {
      state.error = null;
    },

    logoutAdmin: (state) => {
      state.admin = null;
      state.users = [];
      state.token = null;
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminRefreshToken')
    },
  },
});

export const { setAdminData, setUsers, setError, clearError, logoutAdmin } = adminSlice.actions;
export default adminSlice.reducer;
