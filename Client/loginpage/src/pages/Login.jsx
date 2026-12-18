import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import FormInput from '../components/FormInput.jsx';
import PrimaryButton from '../components/PrimaryButton.jsx';
import Checkbox from '../components/Checkbox.jsx';
import Alert from '../components/Alert.jsx';
import { validateEmail, validateLoginPassword } from '../utils/validators.js';
import { loginUser } from '../services/authService.js';

export default function Login() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ email: '', password: '' });
  const [remember, setRemember] = useState(false);
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const errors = { email: validateEmail(values.email), password: validateLoginPassword(values.password) };
  const show = (f) => (touched[f] ? errors[f] : '');
  const onChange = (e) => { setValues((v) => ({ ...v, [e.target.name]: e.target.value })); setFeedback(null); };
  const onBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (errors.email || errors.password) return;
    setLoading(true); setFeedback(null);
    try {
      const res = await loginUser({ ...values, remember });
      setFeedback({ type: 'success', text: res.message });
      navigate('/emergency', { replace: true });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Unable to sign in. Please try again.' });
    } finally { setLoading(false); }
  };

  return (
    <div className="mx-auto w-full max-w-md">
      <h1 className="text-2xl font-bold text-ink sm:text-3xl">Citizen Login</h1>
      <p className="mt-2 text-sm text-mute">Welcome Back! Sign in to access your city services, grievances and bills.</p>

      <form onSubmit={onSubmit} noValidate className="mt-6 space-y-5">
        {feedback && <Alert type={feedback.type}>{feedback.text}</Alert>}
        <FormInput id="email" name="email" type="email" label="Email Address" icon={Mail} placeholder="Enter your email address" autoComplete="email" value={values.email} onChange={onChange} onBlur={onBlur} error={show('email')} />
        <FormInput id="password" name="password" type="password" label="Password" icon={Lock} placeholder="Enter your password" autoComplete="current-password" value={values.password} onChange={onChange} onBlur={onBlur} error={show('password')} />

        <div className="flex items-center justify-between gap-3">
          <Checkbox id="remember" checked={remember} onChange={(e) => setRemember(e.target.checked)}>Remember me</Checkbox>
          <a href="#forgot-password" onClick={(e) => e.preventDefault()} className="text-sm font-medium text-brand underline-offset-4 transition-all hover:underline">Forgot Password?</a>
        </div>

        <PrimaryButton loading={loading} loadingText="Signing in…">Sign In</PrimaryButton>
      </form>

      <p className="mt-6 text-center text-sm text-mute">
        Don't have an account?{' '}
        <Link to="/register" className="font-semibold text-brand underline-offset-4 transition-all hover:underline">Register here</Link>
      </p>
    </div>
  );
}
