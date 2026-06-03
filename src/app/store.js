import { configureStore } from '@reduxjs/toolkit';
import registrationReducer, { persistRegistration } from '../features/registration/registrationSlice.js';

export const store = configureStore({
  reducer: {
    registration: registrationReducer
  }
});

store.subscribe(() => {
  persistRegistration(store.getState());
});
