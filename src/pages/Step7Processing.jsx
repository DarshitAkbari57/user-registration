import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import AuthLayout from '../components/layout/AuthLayout.jsx';
import Loader from '../components/ui/Loader.jsx';
import { completeRegistration } from '../api/endpoints.js';
import { toastApiError } from '../api/axiosInstance.js';
import { setFinalUser } from '../features/registration/registrationSlice.js';
import { ROUTES } from '../utils/constants.js';

const formatDate = (iso) => {
  if (!iso) return null;
  const d = new Date(iso);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

export default function Step7Processing() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const reg = useSelector((s) => s.registration);
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    (async () => {
      try {
        const payload = {
          email: reg.user?.mail,
          mail: reg.user?.mail,
          fname: reg.user?.fname,
          lname: reg.user?.lname,
          password: reg.credentials?.password,
          time_zone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
          token: reg.otp?.token,
          company_id: reg.company?.id,
          areas_of_interest: reg.interests,
          wellbeing_pillars: reg.pillars,
          accepted_privacy_policy: !!reg.credentials?.accepted_privacy_policy,
          birthday: formatDate(reg.credentials?.birthday),
          phone_number: reg.credentials?.phone_number,
          user_type: 0,
          language_id: 1
        };
        const result = await completeRegistration(payload);
        const user = result?.data?.user || null;
        const token = result?.data?.token || null;
        dispatch(setFinalUser(user ? { ...user, token } : { token }));
        navigate(ROUTES.WELCOME, { replace: true });
      } catch (e) {
        toastApiError(e);
        if (e?.code === '-420' || e?.code === '-431') {
          navigate(ROUTES.OTP, { replace: true });
        } else {
          navigate(ROUTES.CREDENTIALS, { replace: true });
        }
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AuthLayout fullScreen>
      <Loader caption="Getting your wellness journey ready..." />
    </AuthLayout>
  );
}
