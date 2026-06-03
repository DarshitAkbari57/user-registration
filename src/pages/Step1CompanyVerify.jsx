import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useState } from 'react';
import toast from 'react-hot-toast';
import AuthLayout from '../components/layout/AuthLayout.jsx';
import RegistrationCard from '../components/registration/RegistrationCard.jsx';
import Input from '../components/ui/Input.jsx';
import PasswordInput from '../components/ui/PasswordInput.jsx';
import Button from '../components/ui/Button.jsx';
import { passwordRules } from '../utils/validators.js';
import { verifyCompany } from '../api/endpoints.js';
import { toastApiError } from '../api/axiosInstance.js';
import { setCompany } from '../features/registration/registrationSlice.js';
import { ROUTES } from '../utils/constants.js';

export default function Step1CompanyVerify() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors, isValid } } = useForm({
    mode: 'onChange',
    defaultValues: { company_name: '', password: '' }
  });

  const onSubmit = async (values) => {
    setSubmitting(true);
    try {
      const result = await verifyCompany({
        company_name: values.company_name.trim(),
        password: values.password
      });
      const row = Array.isArray(result?.data) ? result.data[0] : result?.data;
      if (!row) {
        toast.error('Company not found. Please check your details.');
        return;
      }
      dispatch(setCompany(row));
      toast.success('Company verified!');
      navigate(ROUTES.DETAILS);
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
            label="Company Name"
            placeholder="Enter Company Name"
            error={errors.company_name?.message}
            {...register('company_name', { required: 'Company name is required' })}
          />
          <PasswordInput
            label="Company Password"
            placeholder="Enter Company Password"
            error={errors.password?.message}
            {...register('password', passwordRules)}
          />
          <Button
            type="submit"
            loading={submitting}
            disabled={!isValid}
            className="mt-2 w-full"
          >
            Next
          </Button>
        </form>
      </RegistrationCard>
    </AuthLayout>
  );
}
