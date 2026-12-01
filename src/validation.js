// Quick checks in the browser. The backend checks everything again.
export const STEP_FIELDS = [
  ['fullName', 'email', 'phone', 'dateOfBirth', 'gender'],
  ['address', 'city', 'country', 'interests', 'bio'],
  ['password', 'confirmPassword', 'termsAccepted'],
];

export function validateField(name, form) {
  const value = typeof form[name] === 'string' ? form[name].trim() : form[name];

  switch (name) {
    case 'fullName':
      return value.length >= 3 ? '' : 'Enter at least 3 characters';
    case 'email':
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Enter a valid email address';
    case 'phone':
      return /^\+?[0-9\s-]{7,20}$/.test(value) ? '' : 'Enter a valid phone number';
    case 'dateOfBirth':
      return value && new Date(value) < new Date() && value >= '1900-01-01' ? '' : 'Enter a valid date of birth';
    case 'gender':
      return value ? '' : 'Select an option';
    case 'address':
      return value ? '' : 'Enter your address';
    case 'city':
      return value ? '' : 'Enter your city';
    case 'country':
      return value ? '' : 'Enter your country';
    case 'password':
      // check the untrimmed password
      return /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(form.password) &&
        new TextEncoder().encode(form.password).length <= 72
        ? ''
        : 'Use 8 to 72 characters with a letter and a number';
    case 'confirmPassword':
      return form.confirmPassword && form.confirmPassword === form.password ? '' : 'Passwords do not match';
    case 'termsAccepted':
      return value ? '' : 'Please accept the terms to continue';
    default:
      return '';
  }
}

export function passwordStrength(password) {
  if (!password) return { score: 0, label: '' };
  const score = [
    password.length >= 8,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;
  return { score, label: ['Very weak', 'Weak', 'Fair', 'Good', 'Strong'][score] };
}
