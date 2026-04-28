import { useState, useEffect } from 'react';
import { ShieldAlert, Database, Activity, AlertTriangle } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import './Dashboard.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const API_BASE = 'http://localhost:5000/api';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/dashboard/stats`)
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching stats:', err);
        setLoading(false);
      });
  }, []);

  if (loading || !stats) {
    return <div className="loading-screen"><div className="spinner"></div></div>;
  }

  const lineChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Piracy Instances Detected',
        data: [12, 19, 15, 25, 22, stats.totalPiracyDetected],
        borderColor: '#8b5cf6',
        backgroundColor: 'rgba(139, 92, 246, 0.5)',
        tension: 0.4,
      },
    ],
  };

  const lineChartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top', labels: { color: '#f8fafc' } },
    },
    scales: {
      y: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#94a3b8' } },
      x: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#94a3b8' } },
    }
  };

  const platforms = Object.keys(stats.platformBreakdown || {});
  const platformCounts = Object.values(stats.platformBreakdown || {});

  const doughnutData = {
    labels: platforms.length > 0 ? platforms : ['None'],
    datasets: [
      {
        data: platforms.length > 0 ? platformCounts : [1],
        backgroundColor: [
          '#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'
        ],
        borderWidth: 0,
      },
    ],
  };

  const doughnutOptions = {
    plugins: { legend: { position: 'bottom', labels: { color: '#f8fafc' } } },
    cutout: '70%'
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Overview</h1>
        <div className="status-indicator">
          <span className="dot pulse"></span>
          System Active & Monitoring
        </div>
      </header>

      <div className="stats-grid">
        <div className="stat-card glass-panel">
          <div className="stat-icon blue"><Database /></div>
          <div className="stat-info">
            <h3>Total Assets</h3>
            <p className="stat-value">{stats.totalAssets}</p>
          </div>
        </div>
        <div className="stat-card glass-panel">
          <div className="stat-icon purple"><Activity /></div>
          <div className="stat-info">
            <h3>Piracy Detected</h3>
            <p className="stat-value">{stats.totalPiracyDetected}</p>
          </div>
        </div>
        <div className="stat-card glass-panel">
          <div className="stat-icon red"><AlertTriangle /></div>
          <div className="stat-info">
            <h3>High Risk Cases</h3>
            <p className="stat-value">{stats.highRiskCases}</p>
          </div>
        </div>
        <div className="stat-card glass-panel">
          <div className="stat-icon green"><ShieldAlert /></div>
          <div className="stat-info">
            <h3>Protection Score</h3>
            <p className="stat-value">98.5%</p>
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card glass-panel">
          <h2>Piracy Trends</h2>
          <div className="chart-container">
            <Line data={lineChartData} options={lineChartOptions} />
          </div>
        </div>
        <div className="chart-card glass-panel">
          <h2>Violations by Platform</h2>
          <div className="chart-container doughnut">
            <Doughnut data={doughnutData} options={doughnutOptions} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
