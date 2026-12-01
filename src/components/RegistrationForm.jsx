import { useState } from 'react';
import Field from './Field.jsx';
import SuccessScreen from './SuccessScreen.jsx';
import { registerUser } from '../api.js';
import { STEP_FIELDS, validateField, passwordStrength } from '../validation.js';

const INTERESTS = ['Technology', 'Design', 'Business', 'Marketing', 'Science', 'Sports'];

const TITLES = [
  ['Tell us about you', 'The basics we need to set up your profile.'],
  ['Where are you based?', 'Add your location and what you enjoy.'],
  ['Secure your account', 'Choose a strong password to finish.'],
];

const EMPTY_FORM = {
  fullName: '', email: '', phone: '', dateOfBirth: '', gender: '',
  address: '', city: '', country: '', interests: [], bio: '',
  password: '', confirmPassword: '', newsletter: false, termsAccepted: false,
};

export default function RegistrationForm({ step, setStep }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [serverMessage, setServerMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [createdUser, setCreatedUser] = useState(null);

  const strength = passwordStrength(form.password);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setServerMessage('');
  }

  function toggleInterest(item) {
    setForm((prev) => ({
      ...prev,
      interests: prev.interests.includes(item)
        ? prev.interests.filter((i) => i !== item)
        : [...prev.interests, item],
    }));
  }

  function validateStep() {
    const found = {};
    STEP_FIELDS[step].forEach((name) => {
      const message = validateField(name, form);
      if (message) found[name] = message;
    });
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) document.getElementById(first)?.focus();
    return !first;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (loading || !validateStep()) return;

    if (step < 2) {
      setStep(step + 1);
      return;
    }

    setLoading(true);
    setServerMessage('');
    try {
      const { confirmPassword, ...data } = form; // no need to send this
      const result = await registerUser(data);
      setCreatedUser(result.user);
      setForm(EMPTY_FORM);
      setStep(3);
    } catch (err) {
      setServerMessage(err.message);
      if (err.fields) {
        setErrors(err.fields);
        // jump back to the first step that has a problem
        const badStep = STEP_FIELDS.findIndex((names) => names.some((n) => err.fields[n]));
        if (badStep >= 0) setStep(badStep);
      }
    } finally {
      setLoading(false);
    }
  }

  if (createdUser) {
    return (
      <SuccessScreen
        user={createdUser}
        onReset={() => {
          setCreatedUser(null);
          setShowPassword(false);
          setStep(0);
        }}
      />
    );
  }

  // Shared props for every text input
  const bind = (name) => ({ name, value: form[name], onChange: handleChange, error: errors[name] });

  return (
    <form onSubmit={handleSubmit} noValidate>
      <p className="step-count">Step {step + 1} of 3</p>
      <h2>{TITLES[step][0]}</h2>
      <p className="subtitle">{TITLES[step][1]}</p>

      {serverMessage && <div className="alert" role="alert">{serverMessage}</div>}

      <div className="grid" key={step}>
        {step === 0 && (
          <>
            <Field wide label="Full name" placeholder="Your full name" autoComplete="name" maxLength={60} {...bind('fullName')} />
            <Field wide label="Email address" type="email" placeholder="you@example.com" autoComplete="email" maxLength={100} {...bind('email')} />
            <Field label="Phone number" type="tel" placeholder="+92 300 1234567" autoComplete="tel" maxLength={20} {...bind('phone')} />
            <Field label="Date of birth" type="date" min="1900-01-01" max={new Date().toISOString().slice(0, 10)} autoComplete="bday" {...bind('dateOfBirth')} />
            <Field wide label="Gender" as="select" {...bind('gender')}>
              <option value="">Select an option</option>
              <option>Female</option>
              <option>Male</option>
              <option>Other</option>
              <option>Prefer not to say</option>
            </Field>
          </>
        )}

        {step === 1 && (
          <>
            <Field wide label="Street address" placeholder="House, street, area" autoComplete="street-address" maxLength={200} {...bind('address')} />
            <Field label="City" placeholder="Your city" autoComplete="address-level2" maxLength={60} {...bind('city')} />
            <Field label="Country" placeholder="Your country" autoComplete="country-name" maxLength={60} {...bind('country')} />
            <fieldset className="wide">
              <legend>Interests (optional)</legend>
              <div className="chips">
                {INTERESTS.map((item) => (
                  <button
                    type="button"
                    key={item}
                    className={`chip${form.interests.includes(item) ? ' selected' : ''}`}
                    aria-pressed={form.interests.includes(item)}
                    onClick={() => toggleInterest(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </fieldset>
            <Field wide label={`Short bio (optional) ${form.bio.length}/300`} as="textarea" rows={3} maxLength={300} placeholder="A line or two about yourself" {...bind('bio')} />
          </>
        )}

        {step === 2 && (
          <>
            <Field wide label="Password" type={showPassword ? 'text' : 'password'} placeholder="At least 8 characters" autoComplete="new-password" {...bind('password')} />
            <div className="wide meter">
              <div className="bars" data-score={strength.score}>
                <i /><i /><i /><i />
              </div>
              <span aria-live="polite">{strength.label}</span>
              <button type="button" className="link" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? 'Hide password' : 'Show password'}
              </button>
            </div>
            <Field wide label="Confirm password" type={showPassword ? 'text' : 'password'} placeholder="Type it again" autoComplete="new-password" {...bind('confirmPassword')} />
            <label className="check wide">
              <input type="checkbox" name="newsletter" checked={form.newsletter} onChange={handleChange} />
              Send me news and updates
            </label>
            <label className="check wide">
              <input id="termsAccepted" type="checkbox" name="termsAccepted" checked={form.termsAccepted} onChange={handleChange} />
              I accept the terms and privacy policy
            </label>
            {errors.termsAccepted && <small className="error wide">{errors.termsAccepted}</small>}
          </>
        )}
      </div>

      <div className="actions">
        {step > 0 && (
          <button type="button" className="btn ghost" disabled={loading} onClick={() => { setErrors({}); setServerMessage(''); setStep(step - 1); }}>
            Back
          </button>
        )}
        <button type="submit" className="btn primary" disabled={loading}>
          {loading && <span className="spinner" />}
          {loading ? 'Creating account…' : step < 2 ? 'Continue' : 'Create account'}
        </button>
      </div>
    </form>
  );
}
