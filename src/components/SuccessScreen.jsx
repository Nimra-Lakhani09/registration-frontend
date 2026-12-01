export default function SuccessScreen({ user, onReset }) {
  return (
    <div className="success" role="status">
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="40" r="36" />
        <path d="M24 41l11 11 22-23" />
      </svg>
      <h2>You're in, {user.fullName.split(' ')[0]}!</h2>
      <p>Your account for <strong>{user.email}</strong> has been created.</p>
      <button type="button" className="btn primary" onClick={onReset}>
        Register another person
      </button>
    </div>
  );
}
