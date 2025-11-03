import { configureStore } from '@reduxjs/toolkit';
import applicationReducer from '../slices/applicationSlice';

const store = configureStore({
  reducer: { application: applicationReducer },
});


export default store;