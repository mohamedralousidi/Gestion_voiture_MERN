import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api/voitures';

// --- Thunks pour les opérations asynchrones ---
export const fetchVoitures = createAsyncThunk('voitures/fetchVoitures', async () => {
  const response = await axios.get(BASE_URL);
  return response.data;
});

export const fetchVoitureById = createAsyncThunk('voitures/fetchVoitureById', async (id) => {
  const response = await axios.get(`${BASE_URL}/${id}`);
  return response.data;
});

export const ajouterVoiture = createAsyncThunk('voitures/ajouterVoiture', async (voiture) => {
  const response = await axios.post(BASE_URL, voiture);
  return response.data;
});

export const modifierVoiture = createAsyncThunk('voitures/modifierVoiture', async ({ id, voiture }) => {
  const response = await axios.put(`${BASE_URL}/${id}`, voiture);
  return response.data;
});

export const supprimerVoiture = createAsyncThunk('voitures/supprimerVoiture', async (id) => {
  await axios.delete(`${BASE_URL}/${id}`);
  return id;
});

// --- Nouveaux thunks pour catégories & carburants ---
export const fetchCategories = createAsyncThunk('voitures/fetchCategories', async () => {
  const response = await axios.get(`${BASE_URL}/utils/categories`);
  return response.data;
});

export const fetchCarburants = createAsyncThunk('voitures/fetchCarburants', async () => {
  const response = await axios.get(`${BASE_URL}/utils/carburants`);
  return response.data;
});

// --- Slice Redux ---
const voituresSlice = createSlice({
  name: 'voitures',
  initialState: {
    voitures: [],
    voiture: null,
    categories: [],
    carburants: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearVoiture: (state) => {
      state.voiture = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // --- Fetch all voitures ---
      .addCase(fetchVoitures.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVoitures.fulfilled, (state, action) => {
        state.voitures = action.payload;
        state.loading = false;
      })
      .addCase(fetchVoitures.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // --- Fetch voiture by ID ---
      .addCase(fetchVoitureById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVoitureById.fulfilled, (state, action) => {
        state.voiture = action.payload;
        state.loading = false;
      })
      .addCase(fetchVoitureById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // --- Ajouter une voiture ---
      .addCase(ajouterVoiture.fulfilled, (state, action) => {
        state.voitures.push(action.payload);
      })

      // --- Modifier une voiture ---
      .addCase(modifierVoiture.fulfilled, (state, action) => {
        state.voitures = state.voitures.map((v) =>
          v._id === action.payload._id ? action.payload : v
        );
      })

      // --- Supprimer une voiture ---
      .addCase(supprimerVoiture.fulfilled, (state, action) => {
        state.voitures = state.voitures.filter((v) => v._id !== action.payload);
      })

      // --- Catégories ---
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })

      // --- Carburants ---
      .addCase(fetchCarburants.fulfilled, (state, action) => {
        state.carburants = action.payload;
      });
  },
});

export const { clearVoiture } = voituresSlice.actions;

export default voituresSlice.reducer;
