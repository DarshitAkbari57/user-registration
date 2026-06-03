import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import AuthLayout from '../components/layout/AuthLayout.jsx';
import RegistrationCard from '../components/registration/RegistrationCard.jsx';
import Input from '../components/ui/Input.jsx';
import Button from '../components/ui/Button.jsx';
import { emailRules, nameRules } from '../utils/validators.js';
import { saveUserDetails } from '../api/endpoints.js';
import { toastApiError } from '../api/axiosInstance.js';
import { setUser, setOtp } from '../features/registration/registrationSlice.js';
import { ROUTES, OTP_VALIDITY_MINUTES } from '../utils/constants.js';
import toast from 'react-hot-toast';

export default function Step2UserDetails() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const company = useSelector((s) => s.registration.company);
  const user = useSelector((s) => s.registration.user);
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors, isValid } } = useForm({
    mode: 'onChange',
    defaultValues: {
      mail: user?.mail || '',
      fname: user?.fname || '',
      lname: user?.lname || ''
    }
  });

  const onSubmit = async (values) => {
    setSubmitting(true);
    try {
      const payload = {
        company_id: company.id,
        mail: values.mail.trim(),
        fname: values.fname.trim(),
        lname: values.lname.trim()
      };
      const result = await saveUserDetails(payload);
      const token = result?.data?.token;
      if (!token) {
        toast.error('Could not generate OTP token. Please try again.');
        return;
      }
      dispatch(setUser(payload));
      dispatch(setOtp({ token, expiresAt: Date.now() + OTP_VALIDITY_MINUTES * 60 * 1000 }));
      toast.success(result?.data?.message || 'OTP sent to your email.');
      navigate(ROUTES.OTP);
    } catch (e) {
      toastApiError(e);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <RegistrationCard title="Registration">
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <Input
            label="Email ID"
            placeholder="Enter email id"
            type="email"
            error={errors.mail?.message}
            {...register('mail', emailRules)}
          />
          <Input
            label="First name"
            placeholder="Enter First Name"
            error={errors.fname?.message}
            {...register('fname', nameRules('First name'))}
          />
          <Input
            label="Last name"
            placeholder="Enter Last name"
            error={errors.lname?.message}
            {...register('lname', nameRules('Last name'))}
          />
          <Input
            label="Company name"
            value={company?.company_name || ''}
            disabled
            readOnly
          />
          <Button
            type="submit"
            loading={submitting}
            disabled={!isValid}
            className="mt-2 w-full"
          >
            Verify email
          </Button>
        </form>
      </RegistrationCard>
    </AuthLayout>
  );
}
