import { Navigate, Route, Routes } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ROUTES } from '../utils/constants.js';
import Step1CompanyVerify from '../pages/Step1CompanyVerify.jsx';
import Step2UserDetails from '../pages/Step2UserDetails.jsx';
import Step3OtpVerify from '../pages/Step3OtpVerify.jsx';
import Step4LoginCredentials from '../pages/Step4LoginCredentials.jsx';
import Step5Interests from '../pages/Step5Interests.jsx';
import Step6Pillars from '../pages/Step6Pillars.jsx';
import Step7Processing from '../pages/Step7Processing.jsx';
import Step8Welcome from '../pages/Step8Welcome.jsx';

function StepGuard({ requires, children }) {
  const reg = useSelector((s) => s.registration);

  const checks = {
    company: () => !!reg.company,
    otpToken: () => !!reg.otp?.token,
    otpVerified: () => !!reg.otp?.verified,
    credentials: () => !!reg.credentials,
    interests: () => Array.isArray(reg.interests) && reg.interests.length > 0,
    pillars: () => Array.isArray(reg.pillars) && reg.pillars.length === 3,
    finalUser: () => !!reg.finalUser
  };

  const fallbackFor = {
    company: ROUTES.COMPANY,
    otpToken: ROUTES.DETAILS,
    otpVerified: ROUTES.OTP,
    credentials: ROUTES.CREDENTIALS,
    interests: ROUTES.INTERESTS,
    pillars: ROUTES.PILLARS,
    finalUser: ROUTES.PROCESSING
  };

  for (const req of requires) {
    if (!checks[req]()) return <Navigate to={fallbackFor[req]} replace />;
  }
  return children;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={ROUTES.COMPANY} replace />} />
      <Route path={ROUTES.COMPANY} element={<Step1CompanyVerify />} />
      <Route
        path={ROUTES.DETAILS}
        element={
          <StepGuard requires={['company']}>
            <Step2UserDetails />
          </StepGuard>
        }
      />
      <Route
        path={ROUTES.OTP}
        element={
          <StepGuard requires={['company', 'otpToken']}>
            <Step3OtpVerify />
          </StepGuard>
        }
      />
      <Route
        path={ROUTES.CREDENTIALS}
        element={
          <StepGuard requires={['company', 'otpVerified']}>
            <Step4LoginCredentials />
          </StepGuard>
        }
      />
      <Route
        path={ROUTES.INTERESTS}
        element={
          <StepGuard requires={['company', 'otpVerified', 'credentials']}>
            <Step5Interests />
          </StepGuard>
        }
      />
      <Route
        path={ROUTES.PILLARS}
        element={
          <StepGuard requires={['company', 'otpVerified', 'credentials', 'interests']}>
            <Step6Pillars />
          </StepGuard>
        }
      />
      <Route
        path={ROUTES.PROCESSING}
        element={
          <StepGuard requires={['company', 'otpVerified', 'credentials', 'interests', 'pillars']}>
            <Step7Processing />
          </StepGuard>
        }
      />
      <Route
        path={ROUTES.WELCOME}
        element={
          <StepGuard requires={['finalUser']}>
            <Step8Welcome />
          </StepGuard>
        }
      />
      <Route path="*" element={<Navigate to={ROUTES.COMPANY} replace />} />
    </Routes>
  );
}
