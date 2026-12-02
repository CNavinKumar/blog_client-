import React from 'react';
import { NavLink, Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/admin.css';

function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="admin-wrapper">
      {/* Admin Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <Link to="/" className="admin-brand">
            <span style={{ fontSize: '1.4rem' }}>⚡</span>
            <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>TechPulse</span>
          </Link>
          <span className="admin-badge">CMS</span>
        </div>

        <nav className="admin-nav">
          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) => (isActive ? 'admin-nav-item active' : 'admin-nav-item')}
          >
            📊 Dashboard
          </NavLink>
          <NavLink
            to="/admin/articles"
            className={({ isActive }) => (isActive ? 'admin-nav-item active' : 'admin-nav-item')}
          >
            📝 All Articles
          </NavLink>
          <NavLink
            to="/admin/articles/create"
            className={({ isActive }) => (isActive ? 'admin-nav-item active' : 'admin-nav-item')}
          >
            ➕ New Article
          </NavLink>
          <NavLink
            to="/admin/categories"
            className={({ isActive }) => (isActive ? 'admin-nav-item active' : 'admin-nav-item')}
          >
            📂 Categories
          </NavLink>
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-user-info">
            <span className="admin-user-name">{user?.name || 'Administrator'}</span>
            <span className="admin-user-email">{user?.email || 'admin@techpulse.com'}</span>
          </div>
          <button type="button" onClick={handleLogout} className="admin-logout-btn">
            Sign Out ➔
          </button>
        </div>
      </aside>

      {/* Main Admin Content Container */}
      <div className="admin-main">
        {/* Top Header */}
        <header className="admin-topbar">
          <Link to="/" target="_blank" className="btn btn-outline" style={{ fontSize: 'var(--text-xs)', padding: '6px 14px' }}>
            View Public Website ↗
          </Link>
        </header>

        {/* Dynamic Nested Route Content */}
        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;
