import { useState } from 'react';
import RegistrationForm from './components/RegistrationForm.jsx';

const STEPS = [
  ['Personal details', 'Name, email and contact'],
  ['Location & interests', 'Address and preferences'],
  ['Security', 'Password and consent'],
];

export default function App() {
  const [step, setStep] = useState(0); // 3 means finished

  return (
    <main className="page">
      <div className="orb one" />
      <div className="orb two" />
      <div className="orb three" />

      <section className="card">
        <aside className="side">
          <div>
            <h1>Create your account</h1>
            <p>Three short steps and you're ready to go.</p>
          </div>
          <ol className="steps">
            {STEPS.map(([title, hint], index) => (
              <li
                key={title}
                className={index < step ? 'done' : index === step ? 'active' : ''}
                aria-current={index === step ? 'step' : undefined}
              >
                <span className="dot">{index < step ? '✓' : index + 1}</span>
                <div>
                  <strong>{title}</strong>
                  <small>{hint}</small>
                </div>
              </li>
            ))}
          </ol>
          <p className="note">Your password is encrypted with one-way hashing before it is saved.</p>
        </aside>

        <div className="content">
          <div className="progress">
            <span style={{ width: `${(Math.min(step, 3) / 3) * 100}%` }} />
          </div>
          <RegistrationForm step={step} setStep={setStep} />
        </div>
      </section>
    </main>
  );
}
