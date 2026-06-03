import api from './axiosInstance.js';

export const verifyCompany = async ({ company_name, password }) => {
  const res = await api.post('verify-by-company-name-and-password', { company_name, password });
  return res.data;
};

export const saveUserDetails = async ({ company_id, mail, fname, lname }) => {
  const res = await api.post('save-user-details-and-send-otp', { company_id, mail, fname, lname });
  return res.data;
};

export const verifyOtp = async ({ otp, token }) => {
  const res = await api.post('verify-otp-for-user-registration', { otp, token });
  return res.data;
};

export const resendOtp = async ({ email }) => {
  const res = await api.post('send-otp-for-user-registration', { email });
  return res.data;
};

export const getWellnessInterests = async () => {
  const res = await api.get('viewWellnessInterest');
  return res.data;
};

export const getWellbeingPillars = async (languageId = 1) => {
  const res = await api.get(`get-wellbeing-pillars/${languageId}`);
  return res.data;
};

export const completeRegistration = async (payload) => {
  const res = await api.post('user-registration', payload);
  return res.data;
};
