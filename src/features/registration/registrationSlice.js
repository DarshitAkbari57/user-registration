import { createSlice } from '@reduxjs/toolkit';

const STORAGE_KEY = 'woliba_registration_v1';

const defaultState = {
  step: 1,
  company: null,
  user: null,
  otp: null,
  credentials: null,
  interests: [],
  pillars: [],
  finalUser: null,
  loading: false,
  error: null
};

const loadFromSession = () => {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    return { ...defaultState, ...parsed };
  } catch {
    return defaultState;
  }
};

const slice = createSlice({
  name: 'registration',
  initialState: loadFromSession(),
  reducers: {
    setStep: (s, a) => { s.step = a.payload; },
    setCompany: (s, a) => { s.company = a.payload; s.step = Math.max(s.step, 2); },
    setUser: (s, a) => { s.user = a.payload; },
    setOtp: (s, a) => { s.otp = { ...a.payload, verified: false }; s.step = Math.max(s.step, 3); },
    markOtpVerified: (s) => {
      if (s.otp) s.otp.verified = true;
      s.step = Math.max(s.step, 4);
    },
    setCredentials: (s, a) => { s.credentials = a.payload; s.step = Math.max(s.step, 5); },
    setInterests: (s, a) => { s.interests = a.payload; s.step = Math.max(s.step, 6); },
    setPillars: (s, a) => { s.pillars = a.payload; s.step = Math.max(s.step, 7); },
    setFinalUser: (s, a) => { s.finalUser = a.payload; s.step = 8; },
    setLoading: (s, a) => { s.loading = a.payload; },
    setError: (s, a) => { s.error = a.payload; },
    resetRegistration: () => {
      sessionStorage.removeItem(STORAGE_KEY);
      return defaultState;
    }
  }
});

export const {
  setStep,
  setCompany,
  setUser,
  setOtp,
  markOtpVerified,
  setCredentials,
  setInterests,
  setPillars,
  setFinalUser,
  setLoading,
  setError,
  resetRegistration
} = slice.actions;

export const persistRegistration = (state) => {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state.registration));
  } catch {
    // ignore
  }
};

export default slice.reducer;
