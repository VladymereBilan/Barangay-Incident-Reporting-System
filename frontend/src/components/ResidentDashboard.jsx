import { useMemo, useState } from 'react';

const initialForm = {
  title: '',
  description: '',
  location: '',
  incidentDate: ''
};

function ResidentDashboard({ incidents, onCreateIncident, loading, feedbackMessage }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');

  const sortedIncidents = useMemo(() => {
    return [...incidents].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [incidents]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const isAnyFieldEmpty = Object.values(form).some((value) => !value);

    if (isAnyFieldEmpty) {
      setError('Please fill in all incident fields.');
      return;
    }

    setError('');
    const created = await onCreateIncident(form);
    if (created) {
      setForm(initialForm);
    }
  };

  return (
    <div className="dashboard-grid">
      <section className="card">
        <h2>Report New Incident</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            Incident Title
            <input name="title" value={form.title} onChange={handleChange} placeholder="Example: Noise disturbance" />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="4"
              placeholder="Describe what happened"
            />
          </label>

          <label>
            Location
            <input name="location" value={form.location} onChange={handleChange} placeholder="Street / area" />
          </label>

          <label>
            Incident Date
            <input type="date" name="incidentDate" value={form.incidentDate} onChange={handleChange} />
          </label>

          {(error || feedbackMessage) && <p className={`message ${error ? 'error' : 'success'}`}>{error || feedbackMessage}</p>}

          <button type="submit" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Incident'}
          </button>
        </form>
      </section>

      <section className="card">
        <h2>My Reported Incidents</h2>
        {sortedIncidents.length === 0 && <p className="empty">No incidents submitted yet.</p>}

        <ul className="list">
          {sortedIncidents.map((incident) => (
            <li key={incident._id} className="list-item">
              <div className="list-row">
                <strong>{incident.title}</strong>
                <span className="badge">{incident.status}</span>
              </div>
              <p>{incident.description}</p>
              <small>
                Location: {incident.location} | Date: {new Date(incident.incidentDate).toLocaleDateString()}
              </small>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default ResidentDashboard;
