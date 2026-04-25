import { useState } from 'react';

const statuses = ['submitted', 'under_review', 'assigned', 'in_progress', 'resolved', 'rejected'];

function AdminDashboard({ incidents, onUpdate, loading, feedbackMessage }) {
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
      <h2>Admin Incident Management</h2>
      {feedbackMessage && <p className="message success">{feedbackMessage}</p>}
      {incidents.length === 0 && <p className="empty">No incidents found.</p>}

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
                Reported by: {incident.reportedBy?.fullName || 'Unknown'} | Location: {incident.location}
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
                  Assign Personnel ID
                  <input
                    type="text"
                    value={local.assignedTo ?? incident.assignedTo?._id ?? ''}
                    onChange={(event) => setField(incident._id, 'assignedTo', event.target.value)}
                    placeholder="MongoDB user id"
                  />
                </label>

                <label>
                  Admin Notes
                  <input
                    type="text"
                    value={local.adminNotes ?? incident.adminNotes ?? ''}
                    onChange={(event) => setField(incident._id, 'adminNotes', event.target.value)}
                    placeholder="Optional notes"
                  />
                </label>

                <button
                  type="button"
                  disabled={loading}
                  onClick={() =>
                    onUpdate(incident._id, {
                      status: local.status ?? incident.status,
                      assignedTo: local.assignedTo ?? incident.assignedTo?._id ?? '',
                      adminNotes: local.adminNotes ?? incident.adminNotes ?? ''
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

export default AdminDashboard;
