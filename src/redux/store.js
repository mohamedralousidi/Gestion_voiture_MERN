// redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import voituresReducer from './voituresSlice';

const store = configureStore({
  reducer: {
    voitures: voituresReducer,
  },
});

export default store;
