import { useState, useEffect } from 'react';
import { Activity, AlertTriangle, ExternalLink, RefreshCw, CheckCircle } from 'lucide-react';
import './Monitoring.css';

const API_BASE = 'http://localhost:5000/api';

const Monitoring = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [simulating, setSimulating] = useState(false);

  const fetchLogs = () => {
    fetch(`${API_BASE}/monitoring/logs`)
      .then(res => res.json())
      .then(data => {
        setLogs(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching logs:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const handleSimulate = async () => {
    setSimulating(true);
    try {
      const res = await fetch(`${API_BASE}/monitoring/simulate-scrape`, {
        method: 'POST'
      });
      if (res.ok) {
        fetchLogs();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setTimeout(() => setSimulating(false), 1500); // UI delay for animation
    }
  };

  const getRiskBadge = (level) => {
    return <span className={`badge badge-${level.toLowerCase()}`}>{level} Risk</span>;
  };

  if (loading) {
    return <div className="loading-screen"><div className="spinner"></div></div>;
  }

  return (
    <div className="monitoring-page">
      <header className="page-header">
        <div className="header-title">
          <h1>Live Threat Monitoring</h1>
          <div className="status-indicator">
            <span className="dot pulse"></span>
            Scraping Engine Active
          </div>
        </div>
        <button 
          className={`btn-primary simulate-btn ${simulating ? 'loading' : ''}`}
          onClick={handleSimulate}
          disabled={simulating}
        >
          <RefreshCw className={simulating ? 'spin-icon' : ''} size={18} />
          {simulating ? 'Scanning Web...' : 'Simulate Scraping Engine'}
        </button>
      </header>

      <div className="monitoring-content glass-panel">
        <div className="table-header">
          <h2>Recent Detections</h2>
          <span className="count-badge">{logs.length} Total</span>
        </div>
        
        <div className="table-container">
          <table className="logs-table">
            <thead>
              <tr>
                <th>Time Detected</th>
                <th>Platform</th>
                <th>Risk Level</th>
                <th>Match %</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {logs.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-state">No piracy instances detected yet.</td>
                </tr>
              ) : (
                logs.map(log => (
                  <tr key={log.id} className="new-entry-anim">
                    <td className="time-col">
                      {new Date(log.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      <span className="date-sub">{new Date(log.timestamp).toLocaleDateString()}</span>
                    </td>
                    <td>
                      <div className="platform-cell">
                        <Activity size={14} className="platform-icon" />
                        {log.platform}
                      </div>
                    </td>
                    <td>{getRiskBadge(log.riskLevel)}</td>
                    <td>
                      <div className="score-cell">
                        <span className={`score-text ${log.similarityScore > 95 ? 'high' : ''}`}>
                          {log.similarityScore}%
                        </span>
                        <div className="score-bar-bg">
                          <div 
                            className={`score-bar-fill ${log.similarityScore > 95 ? 'high' : ''}`} 
                            style={{width: `${log.similarityScore}%`}}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`status-badge ${log.status === 'Detected' ? 'pending' : 'resolved'}`}>
                        {log.status === 'Detected' ? <AlertTriangle size={12}/> : <CheckCircle size={12}/>}
                        {log.status}
                      </span>
                    </td>
                    <td>
                      <a href={log.url} target="_blank" rel="noopener noreferrer" className="action-link">
                        View Source <ExternalLink size={14} />
                      </a>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Monitoring;
