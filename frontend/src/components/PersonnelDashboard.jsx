import { useState } from 'react';

const statuses = ['assigned', 'in_progress', 'resolved', 'rejected'];

function PersonnelDashboard({ incidents, onUpdate, loading, feedbackMessage }) {
  const [updates, setUpdates] = useState({});

  const setField = (incidentId, field, value) => {
    setUpdates((prev) => ({
      ...prev,
      [incidentId]: {
        ...prev[incidentId],
        [field]: value
      }
    }));
  };

  return (
    <section className="card full-width">
      <h2>Personnel Assigned Incidents</h2>
      {feedbackMessage && <p className="message success">{feedbackMessage}</p>}
      {incidents.length === 0 && <p className="empty">No incidents assigned to you.</p>}

      <ul className="list">
        {incidents.map((incident) => {
          const local = updates[incident._id] || {};
          return (
            <li key={incident._id} className="list-item">
              <div className="list-row">
                <strong>{incident.title}</strong>
                <span className="badge">{incident.status}</span>
              </div>
              <p>{incident.description}</p>
              <small>
                Resident: {incident.reportedBy?.fullName || 'Unknown'} | Location: {incident.location}
              </small>

              <div className="inline-form">
                <label>
                  Status
                  <select
                    value={local.status ?? incident.status}
                    onChange={(event) => setField(incident._id, 'status', event.target.value)}
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Personnel Notes
                  <input
                    type="text"
                    value={local.personnelNotes ?? incident.personnelNotes ?? ''}
                    onChange={(event) => setField(incident._id, 'personnelNotes', event.target.value)}
                    placeholder="Update details"
                  />
                </label>

                <button
                  type="button"
                  disabled={loading}
                  onClick={() =>
                    onUpdate(incident._id, {
                      status: local.status ?? incident.status,
                      personnelNotes: local.personnelNotes ?? incident.personnelNotes ?? ''
                    })
                  }
                >
                  {loading ? 'Saving...' : 'Update'}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default PersonnelDashboard;
