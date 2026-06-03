export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const NAME_REGEX = /^[A-Za-z][A-Za-z\s'-]*$/;
export const PHONE_REGEX = /^\+?[0-9]{7,15}$/;

export const passwordRules = {
  required: 'Password is required',
  minLength: { value: 8, message: 'Minimum 8 characters' },
  validate: {
    hasUpper: (v) => /[A-Z]/.test(v) || 'At least 1 uppercase letter required',
    hasDigit: (v) => /[0-9]/.test(v) || 'At least 1 number required'
  }
};

export const emailRules = {
  required: 'Email is required',
  pattern: { value: EMAIL_REGEX, message: 'Enter a valid email address' }
};

export const nameRules = (label = 'Name') => ({
  required: `${label} is required`,
  pattern: { value: NAME_REGEX, message: `${label} can only contain letters` }
});

export const phoneRules = {
  required: 'Contact number is required',
  pattern: { value: PHONE_REGEX, message: 'Enter a valid phone number' }
};

export const isStrongPassword = (v) =>
  typeof v === 'string' && v.length >= 8 && /[A-Z]/.test(v) && /[0-9]/.test(v);
