import { NavLink } from 'react-router-dom';
import { LayoutDashboard, UploadCloud, Activity, FileText, ShieldAlert } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-header">
        <ShieldAlert className="logo-icon" size={32} />
        <h2 className="logo-text">SportsShield<span className="ai-badge">AI</span></h2>
      </div>
      
      <nav className="sidebar-nav">
        <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/upload" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <UploadCloud size={20} />
          <span>Upload Asset</span>
        </NavLink>
        <NavLink to="/monitoring" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <Activity size={20} />
          <span>Live Monitoring</span>
        </NavLink>
        <NavLink to="/reports" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <FileText size={20} />
          <span>Reports</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="avatar">A</div>
          <div className="details">
            <span className="name">Admin User</span>
            <span className="role">Superadmin</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
