import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import toast from 'react-hot-toast';
import AuthLayout from '../components/layout/AuthLayout.jsx';
import RegistrationCard from '../components/registration/RegistrationCard.jsx';
import OTPInput from '../components/ui/OTPInput.jsx';
import Button from '../components/ui/Button.jsx';
import useOtpInput from '../hooks/useOtpInput.js';
import useCountdown from '../hooks/useCountdown.js';
import { verifyOtp, resendOtp } from '../api/endpoints.js';
import { toastApiError } from '../api/axiosInstance.js';
import { setOtp, markOtpVerified } from '../features/registration/registrationSlice.js';
import { ROUTES, OTP_TIMER_SECONDS, OTP_VALIDITY_MINUTES } from '../utils/constants.js';

export default function Step3OtpVerify() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const otp = useSelector((s) => s.registration.otp);
  const user = useSelector((s) => s.registration.user);

  const otpInput = useOtpInput(6);
  const timer = useCountdown(OTP_TIMER_SECONDS);

  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await verifyOtp({ otp: otpInput.value, token: otp.token });
      dispatch(markOtpVerified());
      toast.success('OTP verified!');
      navigate(ROUTES.CREDENTIALS);
    } catch (e) {
      toastApiError(e);
      if (e?.code === '-420' || e?.code === '-431') {
        otpInput.reset();
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleResend = async () => {
    if (!user?.mail) return;
    setResending(true);
    try {
      const res = await resendOtp({ email: user.mail });
      const newToken = res?.data?.token;
      if (newToken) {
        dispatch(setOtp({
          token: newToken,
          expiresAt: Date.now() + OTP_VALIDITY_MINUTES * 60 * 1000
        }));
      }
      timer.start(OTP_TIMER_SECONDS);
      otpInput.reset();
      toast.success('A new OTP has been sent.');
    } catch (e) {
      toastApiError(e);
    } finally {
      setResending(false);
    }
  };

  return (
    <AuthLayout>
      <RegistrationCard title="Input verification code">
        <p className="text-center text-xs text-gray-500 -mt-4 mb-4">
          We've sent a 6-digit OTP to your work email. Please enter it below to continue.
        </p>
        <OTPInput {...otpInput} disabled={submitting} />
        <p className="mt-4 text-center text-xs text-brand-navy">
          {timer.isExpired ? (
            <button
              type="button"
              className="font-semibold text-brand-coral hover:underline disabled:opacity-50"
              onClick={handleResend}
              disabled={resending}
            >
              {resending ? 'Resending…' : 'Resend OTP'}
            </button>
          ) : (
            <>Resend OTP in <span className="font-semibold">{timer.formatted}</span></>
          )}
        </p>
        <div className="mt-6 flex items-center gap-3">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => navigate(ROUTES.DETAILS)}
          >
            &lt; Back
          </Button>
          <Button
            className="flex-1"
            disabled={!otpInput.isComplete || timer.isExpired}
            loading={submitting}
            onClick={handleSubmit}
          >
            Submit
          </Button>
        </div>
      </RegistrationCard>
    </AuthLayout>
  );
}
