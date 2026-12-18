import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Mail, Calendar, Users, MapPin, Lock } from 'lucide-react';
import FormInput from '../components/FormInput.jsx';
import PrimaryButton from '../components/PrimaryButton.jsx';
import Checkbox from '../components/Checkbox.jsx';
import Alert from '../components/Alert.jsx';
import * as v from '../utils/validators.js';
import { PROFILE_STORAGE_KEY } from '../services/authService.js';

const initial = { fullName: '', email: '', dob: '', gender: '', address: '', password: '', confirm: '' };
const strengthLabels = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'];

export default function Register() {
  const [values, setValues] = useState(initial);
  const [agree, setAgree] = useState(false);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const errors = useMemo(() => ({
    fullName: v.validateName(values.fullName),
    email: v.validateEmail(values.email),
    dob: v.validateDob(values.dob),
    gender: v.validateGender(values.gender),
    address: v.validateAddress(values.address),
    password: v.validatePassword(values.password),
    confirm: v.validateConfirm(values.password, values.confirm),
  }), [values]);

  const valid = Object.values(errors).every((e) => !e) && agree;
  const show = (f) => (touched[f] || submitted ? errors[f] : '');
  const strength = v.passwordStrength(values.password);
  const today = new Date().toISOString().split('T')[0];

  const onChange = (e) => { setValues((s) => ({ ...s, [e.target.name]: e.target.value })); setFeedback(null); };
  const onBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));
  const field = (name) => ({ id: name, name, value: values[name], onChange, onBlur, error: show(name) });

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (!valid) return;
    setLoading(true); setFeedback(null);
    try {
      const payload = {
        fullName: values.fullName,
        email: values.email,
        dob: values.dob,
        gender: values.gender,
        address: values.address,
      };
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify({
        ...payload,
        registrationDetails: 'Frontend demo registration',
        registrationDate: new Date().toISOString(),
      }));
      setFeedback({ type: 'success', text: 'Registration details saved in this browser.' });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Unable to create account. Please try again.' });
    } finally { setLoading(false); }
  };

  return (
    <div className="mx-auto w-full max-w-lg">
      <h1 className="text-2xl font-bold text-ink sm:text-3xl">Citizen Registration</h1>
      <p className="mt-2 text-sm text-mute">Fill in your details to create an account in the Ahilyanagar City Portal.</p>

      <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
        {feedback && <Alert type={feedback.type}>{feedback.text}</Alert>}

        <FormInput {...field('fullName')} label="Full Name" icon={User} placeholder="Enter your full name" autoComplete="name" />
        <FormInput {...field('email')} type="email" label="Email Address" icon={Mail} placeholder="Enter your email address" autoComplete="email" />

        <div className="grid gap-4 sm:grid-cols-2">
          <FormInput {...field('dob')} type="date" label="Date of Birth" icon={Calendar} placeholder="Select your date of birth" min="1900-01-01" max={today} autoComplete="bday" />
          <FormInput {...field('gender')} as="select" label="Gender" icon={Users}>
            <option value="" disabled>Select your gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
            <option value="undisclosed">Prefer not to say</option>
          </FormInput>
        </div>

        <FormInput {...field('address')} as="textarea" rows={3} label="Address" icon={MapPin} placeholder="Enter your complete address" autoComplete="street-address" />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <FormInput {...field('password')} type="password" label="Password" icon={Lock} placeholder="Create a password" autoComplete="new-password" />
            {values.password && (
              <div className="mt-2" aria-live="polite">
                <div className="flex gap-1">
                  {[1, 2, 3, 4].map((i) => (
                    <span key={i} className={`h-1 flex-1 rounded-full transition-colors duration-300 ${i <= strength ? 'bg-brand' : 'bg-mute/20'}`} />
                  ))}
                </div>
                <p className="mt-1 text-xs text-mute">Strength: {strengthLabels[strength]}</p>
              </div>
            )}
          </div>
          <FormInput {...field('confirm')} type="password" label="Confirm Password" icon={Lock} placeholder="Confirm your password" autoComplete="new-password" />
        </div>

        <Checkbox id="declaration" checked={agree} onChange={(e) => setAgree(e.target.checked)} error={submitted && !agree ? 'You must accept the declaration to continue.' : ''}>
          I hereby declare that the details provided are accurate and agree to the{' '}
          <a href="#terms" onClick={(e) => e.preventDefault()} className="font-medium text-brand underline-offset-4 hover:underline">Terms of Service</a>{' '}and{' '}
          <a href="#privacy" onClick={(e) => e.preventDefault()} className="font-medium text-brand underline-offset-4 hover:underline">Citizen Privacy Policy</a>.
        </Checkbox>

        <PrimaryButton disabled={!valid} loading={loading} loadingText="Creating account…">Create Account</PrimaryButton>
      </form>

      <p className="mt-6 text-center text-sm text-mute">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-brand underline-offset-4 transition-all hover:underline">Login here</Link>
      </p>
    </div>
  );
}
