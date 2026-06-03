import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import AuthLayout from '../components/layout/AuthLayout.jsx';
import Button from '../components/ui/Button.jsx';
import { resetRegistration } from '../features/registration/registrationSlice.js';
import { ROUTES } from '../utils/constants.js';

export default function Step8Welcome() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const finalUser = useSelector((s) => s.registration.finalUser);
  const user = useSelector((s) => s.registration.user);
  const fname = finalUser?.fname || user?.fname || 'there';

  const onStart = () => {
    dispatch(resetRegistration());
    navigate(ROUTES.COMPANY);
  };

  return (
    <AuthLayout fullScreen>
      <div className="card-shell max-w-2xl text-center">
        <div className="mx-auto mb-6 flex h-32 w-32 items-center justify-center">
          <svg viewBox="0 0 120 120" className="h-full w-full text-brand-navy" fill="none">
            <circle cx="60" cy="36" r="10" stroke="currentColor" strokeWidth="3" />
            <path d="M30 90c0-12 14-22 30-22s30 10 30 22" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M40 88c-6 0-12-2-15-6M80 88c6 0 12-2 15-6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M35 30l4 4M85 30l-4 4" stroke="#E76A6E" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-brand-navy">Welcome {fname}!</h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-gray-500">
          Welcome to Woliba! You'll find wellness challenges, fitness and recipe videos,
          and daily tips to support your health goals. Download our iOS or Android app
          and start your wellbeing journey today.
        </p>
        <Button className="mt-6" onClick={onStart}>Let's get Started</Button>
      </div>
    </AuthLayout>
  );
}
