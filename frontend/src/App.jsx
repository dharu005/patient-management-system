/**import React from 'react'; import {Routes,Route,Navigate,Link,useNavigate} from 'react-router-dom'; import {useDispatch,useSelector} from 'react-redux'; import {logout} from './features/auth/authSlice'; import Login from './pages/Login'; import Dashboard from './pages/Dashboard'; import Patients from './pages/Patients'; import Billing from './pages/Billing';
function Shell(){const dispatch=useDispatch(),nav=useNavigate();return <><header><b>CareDesk</b><nav><Link to="/">Dashboard</Link><Link to="/patients">Patients</Link><Link to="/billing">Billing</Link><button className="link" onClick={()=>{dispatch(logout());nav('/login')}}>Logout</button></nav></header><main><Routes><Route path="/" element={<Dashboard/>}/><Route path="/patients" element={<Patients/>}/><Route path="/billing" element={<Billing/>}/><Route path="*" element={<Navigate to="/"/>}/></Routes></main></>}
export default function App(){const token=useSelector(s=>s.auth.token);return token?<Shell/>:<Routes><Route path="/login" element={<Login/>}/><Route path="*" element={<Navigate to="/login"/>}/></Routes>}
**/

import React from 'react';
import {
  Routes,
  Route,
  Navigate,
  NavLink,
  useLocation,
  useNavigate
} from 'react-router-dom';

import { useDispatch, useSelector } from 'react-redux';
import { logout } from './features/auth/authSlice';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Billing from './pages/Billing';

const navigation = [
  { name: 'Dashboard', path: '/', icon: '▦' },
  { name: 'Patients', path: '/patients', icon: '♙' },
  { name: 'Billing', path: '/billing', icon: '▤' }
];

function Shell() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const currentPage =
    navigation.find(item => item.path === location.pathname)?.name ||
    'Dashboard';

  function handleLogout() {
    dispatch(logout());
    navigate('/login');
  }

  return (
    <div className="app-layout">

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">✚</div>
          <div>
            <h2>CareDesk</h2>
            <span>HEALTHCARE MANAGEMENT</span>
          </div>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">WORKSPACE</p>

          <nav className="sidebar-nav">
            {navigation.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  isActive ? 'nav-item active' : 'nav-item'
                }
              >
                <span className="nav-icon">{item.icon}</span>
                <span>{item.name}</span>
                <span className="nav-arrow">›</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="sidebar-bottom">
          <div className="support-card">
            <div className="support-icon">♡</div>
            <strong>Need assistance?</strong>
            <p>Manage your healthcare workspace with ease.</p>
          </div>

          <button
            className="logout-button"
            onClick={handleLogout}
          >
            <span>↪</span> Sign out
          </button>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / {currentPage}</p>
            <h2>{currentPage}</h2>
          </div>

          <div className="topbar-right">
            <div className="admin-profile">
              <div className="admin-avatar">A</div>
              <div>
                <strong>Administrator</strong>
                <span>System Admin</span>
              </div>
            </div>
          </div>
        </header>

        <main className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/billing" element={<Billing />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <footer className="app-footer">
          © 2026 CareDesk Healthcare Management System
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  const token = useSelector(state => state.auth.token);

  return token ? (
    <Shell />
  ) : (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
