import { createSlice } from '@reduxjs/toolkit';

// État de la petite notification affichée en bas de l'écran
const uiSlice = createSlice({
  name: 'ui',
  initialState: { message: '', type: 'succes', visible: false },
  reducers: {
    showToast: (state, action) => {
      state.message = action.payload.message;
      state.type = action.payload.type || 'succes';
      state.visible = true;
    },
    hideToast: (state) => {
      state.visible = false;
    }
  }
});

export const { showToast, hideToast } = uiSlice.actions;
export default uiSlice.reducer;
