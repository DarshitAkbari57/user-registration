import { useForm, Controller } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import DatePicker from 'react-datepicker';
import AuthLayout from '../components/layout/AuthLayout.jsx';
import RegistrationCard from '../components/registration/RegistrationCard.jsx';
import PasswordInput from '../components/ui/PasswordInput.jsx';
import Input from '../components/ui/Input.jsx';
import Button from '../components/ui/Button.jsx';
import Checkbox from '../components/ui/Checkbox.jsx';
import { passwordRules, phoneRules } from '../utils/validators.js';
import { setCredentials } from '../features/registration/registrationSlice.js';
import { ROUTES } from '../utils/constants.js';

export default function Step4LoginCredentials() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const existing = useSelector((s) => s.registration.credentials);

  const { register, handleSubmit, watch, control, formState: { errors, isValid } } = useForm({
    mode: 'onChange',
    defaultValues: {
      password: existing?.password || '',
      confirm_password: existing?.password || '',
      birthday: existing?.birthday ? new Date(existing.birthday) : null,
      phone_number: existing?.phone_number || '',
      work_anniversary: existing?.work_anniversary ? new Date(existing.work_anniversary) : null,
      accepted_privacy_policy: existing?.accepted_privacy_policy || false
    }
  });

  const password = watch('password');

  const onSubmit = (values) => {
    dispatch(setCredentials({
      password: values.password,
      birthday: values.birthday ? values.birthday.toISOString() : null,
      phone_number: values.phone_number,
      work_anniversary: values.work_anniversary ? values.work_anniversary.toISOString() : null,
      accepted_privacy_policy: !!values.accepted_privacy_policy
    }));
    navigate(ROUTES.INTERESTS);
  };

  return (
    <AuthLayout>
      <RegistrationCard title="Login Credentials">
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <PasswordInput
            label="Password"
            placeholder="Enter password"
            error={errors.password?.message}
            {...register('password', passwordRules)}
          />
          <PasswordInput
            label="Confirm password"
            placeholder="Enter password"
            error={errors.confirm_password?.message}
            {...register('confirm_password', {
              required: 'Please confirm your password',
              validate: (v) => v === password || 'Passwords do not match. Please re-enter.'
            })}
          />

          <div className="mb-4">
            <label className="label-base">Birthday</label>
            <Controller
              control={control}
              name="birthday"
              rules={{ required: 'Birthday is required' }}
              render={({ field }) => (
                <DatePicker
                  selected={field.value}
                  onChange={(d) => field.onChange(d)}
                  placeholderText="Select date of birth (MM/DD/YYYY)"
                  dateFormat="MM/dd/yyyy"
                  maxDate={new Date()}
                  showYearDropdown
                  showMonthDropdown
                  dropdownMode="select"
                  className={`input-base ${errors.birthday ? 'input-error' : ''}`}
                />
              )}
            />
            {errors.birthday && <p className="mt-1 text-xs text-brand-error">{errors.birthday.message}</p>}
          </div>

          <Input
            label="Contact number"
            placeholder="Enter contact number"
            inputMode="tel"
            error={errors.phone_number?.message}
            {...register('phone_number', phoneRules)}
          />

          <div className="mb-4">
            <label className="label-base">Work anniversary (optional)</label>
            <Controller
              control={control}
              name="work_anniversary"
              render={({ field }) => (
                <DatePicker
                  selected={field.value}
                  onChange={(d) => field.onChange(d)}
                  placeholderText="Select work anniversary (MM/DD/YYYY)"
                  dateFormat="MM/dd/yyyy"
                  maxDate={new Date()}
                  showYearDropdown
                  dropdownMode="select"
                  className="input-base"
                  isClearable
                />
              )}
            />
          </div>

          <Controller
            control={control}
            name="accepted_privacy_policy"
            rules={{ required: 'You must accept the Terms and Privacy Policy' }}
            render={({ field }) => (
              <div className="mb-4">
                <Checkbox checked={field.value} onChange={field.onChange}>
                  I agree to Woliba's <a href="#" className="text-brand-coral underline">Terms of Service</a> and{' '}
                  <a href="#" className="text-brand-coral underline">Privacy Policy</a>.
                </Checkbox>
                {errors.accepted_privacy_policy && (
                  <p className="mt-1 text-xs text-brand-error">{errors.accepted_privacy_policy.message}</p>
                )}
              </div>
            )}
          />

          <div className="mt-6 flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => navigate(ROUTES.OTP)}
            >
              &lt; Back
            </Button>
            <Button type="submit" className="flex-1" disabled={!isValid}>
              Next
            </Button>
          </div>
        </form>
      </RegistrationCard>
    </AuthLayout>
  );
}
