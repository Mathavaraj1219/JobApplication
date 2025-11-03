import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const postApplication = createAsyncThunk('application/postApplication', async(formInfo) => {
    const response = await axios.post(`${API_URL}/api/application`,formInfo);
    return response.data;
});


export const getApplication = createAsyncThunk('application/getApplication', async() => {
    const response = await axios.get(`${API_URL}/api/application`);
    return response.data;
});

export const getApplicationFile = createAsyncThunk('application/getApplicationFile', async(id) => {
    const response = await axios.get(`${API_URL}/api/application/${id}`);
    return response.data;
});


const applicationSlice = createSlice({
  name: 'application',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getApplication.pending, (state) => { state.status = 'loading'; })
      .addCase(getApplication.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(getApplication.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(postApplication.fulfilled, (state, action) => {
        state.items(action.payload);
      })
  }
});


export default applicationSlice.reducer;