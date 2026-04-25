import { useState } from 'react';

const initialForm = {
  email: '',
  password: ''
};

function LoginForm({ onLogin, loading, errorMessage }) {
  const [form, setForm] = useState(initialForm);
  const [localError, setLocalError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.email || !form.password) {
      setLocalError('Email and password are required.');
      return;
    }

    setLocalError('');
    onLogin(form);
  };

  return (
    <section className="card login-card">
      <h1>Barangay Incident Reporting System</h1>
      <p className="subtitle">Login as resident, admin, or personnel.</p>

      <form onSubmit={handleSubmit} className="form-grid">
        <label>
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
          />
        </label>

        <label>
          Password
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter password"
          />
        </label>

        {(localError || errorMessage) && <p className="message error">{localError || errorMessage}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      <p className="helper-text">
        Ask your backend admin to create test accounts with roles: resident, admin, personnel.
      </p>
    </section>
  );
}

export default LoginForm;
