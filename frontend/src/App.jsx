import { useEffect, useState } from 'react';
import './App.css';
import LoginForm from './components/LoginForm';
import ResidentDashboard from './components/ResidentDashboard';
import AdminDashboard from './components/AdminDashboard';
import PersonnelDashboard from './components/PersonnelDashboard';
import { api } from './services/api';

const STORAGE_KEY = 'barangay_auth';

function App() {
  const [auth, setAuth] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  });
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const user = auth?.user;
  const token = auth?.token;

  const saveAuth = (authData) => {
    setAuth(authData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(authData));
  };

  const clearMessages = () => {
    setErrorMessage('');
    setFeedbackMessage('');
  };

  const loadIncidentsByRole = async (currentToken, role) => {
    if (!currentToken || !role) {
      return;
    }

    if (role === 'resident') {
      const response = await api.getMyIncidents(currentToken);
      setIncidents(response.data || []);
      return;
    }

    if (role === 'admin') {
      const response = await api.getAllIncidentsForAdmin(currentToken);
      setIncidents(response.data || []);
      return;
    }

    if (role === 'personnel') {
      const response = await api.getAssignedIncidentsForPersonnel(currentToken);
      setIncidents(response.data || []);
    }
  };

  useEffect(() => {
    const initialize = async () => {
      if (!token || !user?.role) {
        return;
      }

      setLoading(true);
      clearMessages();
      try {
        await loadIncidentsByRole(token, user.role);
      } catch (error) {
        setErrorMessage(error.message);
      } finally {
        setLoading(false);
      }
    };

    initialize();
  }, [token, user?.role]);

  const handleLogin = async (form) => {
    setLoading(true);
    clearMessages();

    try {
      const loginResponse = await api.login(form);
      const loginData = loginResponse.data;
      const profileResponse = await api.getMyProfile(loginData.token);

      const authData = {
        token: loginData.token,
        user: profileResponse.data
      };

      saveAuth(authData);
      await loadIncidentsByRole(authData.token, authData.user.role);
      setFeedbackMessage('Login successful.');
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setAuth(null);
    setIncidents([]);
    clearMessages();
    localStorage.removeItem(STORAGE_KEY);
  };

  const handleCreateIncident = async (incidentForm) => {
    setLoading(true);
    clearMessages();
    try {
      await api.createIncident(token, incidentForm);
      await loadIncidentsByRole(token, user.role);
      setFeedbackMessage('Incident submitted successfully.');
      return true;
    } catch (error) {
      setErrorMessage(error.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleAdminUpdate = async (incidentId, updateBody) => {
    setLoading(true);
    clearMessages();
    try {
      const payload = {
        status: updateBody.status,
        adminNotes: updateBody.adminNotes,
        assignedTo: updateBody.assignedTo || null
      };
      await api.updateIncidentByAdmin(token, incidentId, payload);
      await loadIncidentsByRole(token, user.role);
      setFeedbackMessage('Incident updated successfully.');
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePersonnelUpdate = async (incidentId, updateBody) => {
    setLoading(true);
    clearMessages();
    try {
      await api.updateAssignedIncidentByPersonnel(token, incidentId, updateBody);
      await loadIncidentsByRole(token, user.role);
      setFeedbackMessage('Assigned incident updated successfully.');
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell">
      <header className="topbar">
        <div>
          <p className="brand">Barangay Incident Reporting System</p>
          {user && <p className="role">Logged in as {user.fullName} ({user.role})</p>}
        </div>
        {user && (
          <button type="button" onClick={handleLogout} className="ghost-btn">
            Logout
          </button>
        )}
      </header>

      {errorMessage && <p className="message error container-message">{errorMessage}</p>}

      {!user && <LoginForm onLogin={handleLogin} loading={loading} errorMessage={errorMessage} />}

      {user?.role === 'resident' && (
        <ResidentDashboard
          incidents={incidents}
          onCreateIncident={handleCreateIncident}
          loading={loading}
          feedbackMessage={feedbackMessage}
        />
      )}

      {user?.role === 'admin' && (
        <AdminDashboard
          incidents={incidents}
          onUpdate={handleAdminUpdate}
          loading={loading}
          feedbackMessage={feedbackMessage}
        />
      )}

      {user?.role === 'personnel' && (
        <PersonnelDashboard
          incidents={incidents}
          onUpdate={handlePersonnelUpdate}
          loading={loading}
          feedbackMessage={feedbackMessage}
        />
      )}
    </div>
  );
}

export default App;
