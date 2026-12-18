import { useNavigate } from 'react-router-dom';
import { LogOut, UserCircle } from 'lucide-react';
import { AUTH_SESSION_KEY, DEMO_AUTH, PROFILE_STORAGE_KEY } from '../services/authService.js';

const DEMO_PROFILE = {
  fullName: 'Temporary Demo Citizen',
  email: DEMO_AUTH.email,
  address: 'Ahilyanagar, Maharashtra',
  dob: 'Demo profile',
  gender: 'Prefer not to say',
  registrationDetails: 'Temporary frontend demo account',
};

export default function AccountPage() {
  const navigate = useNavigate();
  let profile = DEMO_PROFILE;
  try {
    const registered = JSON.parse(localStorage.getItem(PROFILE_STORAGE_KEY));
    if (registered) {
      profile = {
        fullName: registered.fullName,
        email: registered.email,
        address: registered.address,
        dob: registered.dob,
        gender: registered.gender,
        registrationDetails: `${registered.registrationDetails || 'Frontend registration'}${registered.registrationDate ? ` · ${new Date(registered.registrationDate).toLocaleDateString()}` : ''}`,
      };
    }
  } catch {
    // Use clearly identified demo profile data.
  }

  const logout = () => {
    localStorage.removeItem(AUTH_SESSION_KEY);
    sessionStorage.removeItem(AUTH_SESSION_KEY);
    navigate('/login', { replace: true });
  };

  const fields = [
    ['Full Name', profile.fullName],
    ['Email Address', profile.email],
    ['Residential Address', profile.address],
    ['Date of Birth', profile.dob],
    ['Gender', profile.gender],
    ['Registration Details', profile.registrationDetails],
  ];

  return (
    <div className="account-page">
      <div className="account-card">
        <div className="account-heading">
          <div className="account-avatar"><UserCircle /></div>
          <div>
            <h1>Account</h1>
            <p>Citizen profile for the Smart City Portal</p>
          </div>
        </div>
        <dl className="account-grid">
          {fields.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <button type="button" className="account-logout" onClick={logout}>
          <LogOut />
          Logout
        </button>
      </div>
    </div>
  );
}
