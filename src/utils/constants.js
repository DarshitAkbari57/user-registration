export const ROUTES = {
  COMPANY: '/register/company',
  DETAILS: '/register/details',
  OTP: '/register/otp',
  CREDENTIALS: '/register/credentials',
  INTERESTS: '/register/interests',
  PILLARS: '/register/pillars',
  PROCESSING: '/register/processing',
  WELCOME: '/register/welcome'
};

export const CLOUDFRONT_URL =
  import.meta.env.VITE_CLOUDFRONT_URL || 'https://d38xnw03cl4zf4.cloudfront.net';

export const OTP_TIMER_SECONDS = 180;
export const OTP_VALIDITY_MINUTES = 10;

export const ERROR_MESSAGES = {
  '-419': 'Invalid OTP. Please check and try again.',
  '-420': 'OTP has expired. Please verify again.',
  '-431': 'Session expired. Please verify your email again.',
  '-430': 'Failed to send OTP. Please try again.',
  '-102': 'This email is already registered.',
  '-500': 'Something went wrong. Please try again.',
  DEFAULT: 'Something went wrong. Please try again.'
};

export const PILLARS_FALLBACK = [
  { id: 1, pillar_title: 'Physical Wellbeing', description: 'Energy, movement, sleep, and routine care' },
  { id: 2, pillar_title: 'Mental Wellbeing', description: 'Clarity, focus, and mindfulness' },
  { id: 3, pillar_title: 'Emotional Wellbeing', description: 'Resilience, self-awareness, and emotion regulation' },
  { id: 4, pillar_title: 'Social Wellbeing', description: 'Relationships and meaningful connection' },
  { id: 5, pillar_title: 'Intellectual Wellbeing', description: 'Growth, creativity, and learning' },
  { id: 6, pillar_title: 'Occupational Wellbeing', description: 'Purpose, performance, and work-life balance' },
  { id: 7, pillar_title: 'Spiritual Wellbeing', description: 'Values, meaning, and inner alignment' },
  { id: 8, pillar_title: 'Environmental Wellbeing', description: 'Healthy, safe, and productive surroundings' },
  { id: 9, pillar_title: 'Purpose & Contribution', description: 'Doing-well and living-well with meaning' },
  { id: 10, pillar_title: 'Longevity', description: 'A sustainable, healthy lifestyle for the long term' },
  { id: 11, pillar_title: 'Nutritional Wellbeing', description: 'Fueling your body and brain with nutrients' },
  { id: 12, pillar_title: 'Financial Wellbeing', description: 'Security, budgeting, and long-term stability' }
];
