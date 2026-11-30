/** import React,{useState} from 'react'; import {useDispatch,useSelector} from 'react-redux'; import {login} from '../features/auth/authSlice'; export default function Login(){const [email,setEmail]=useState('admin@demo.com'),[password,setPassword]=useState('Admin@123');const dispatch=useDispatch(),{loading,error}=useSelector(s=>s.auth);return <div className="login"><form className="panel" onSubmit={e=>{e.preventDefault();dispatch(login({email,password}));}}><h1>Patient Management</h1><p>Sign in to continue</p><label>Email</label><input type="email" required value={email} onChange={e=>setEmail(e.target.value)}/><label>Password</label><input type="password" required minLength="6" value={password} onChange={e=>setPassword(e.target.value)}/>{error&&<p className="error">{String(error)}</p>}<button disabled={loading}>{loading?'Signing in...':'Login'}</button><small>Demo: admin@demo.com / Admin@123</small></form></div>}
**/

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../features/auth/authSlice';

export default function Login() {
  const [email, setEmail] = useState('admin@demo.com');
  const [password, setPassword] = useState('Admin@123');
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login({ email, password }));
  };

  return (
    <div className="login-page">
      <div className="login-shell">

        <section className="login-welcome">
          <div className="brand">
            <div className="brand-icon">✚</div>
            <div>
              <h2>CareDesk</h2>
              <span>HEALTHCARE MANAGEMENT</span>
            </div>
          </div>

          <div className="welcome-content">
            <span className="welcome-tag">SMART HEALTHCARE WORKSPACE</span>
            <h1>Healthcare management, made simpler.</h1>
            <p>
              Manage patient records, track billing and streamline
              your healthcare operations — all in one place.
            </p>

            <div className="welcome-features">
              <div><span>✓</span> Patient record management</div>
              <div><span>✓</span> Billing and payment tracking</div>
              <div><span>✓</span> Centralized dashboard</div>
            </div>
          </div>

          <div className="welcome-footer">
            © 2026 CareDesk Healthcare Management
          </div>
        </section>

        <section className="login-form-section">
          <form className="login-card" onSubmit={handleSubmit}>
            <div className="mobile-brand">✚ CareDesk</div>

            <div className="login-heading-icon">♙</div>
            <span className="login-eyebrow">WELCOME BACK</span>
            <h2>Sign in to your account</h2>
            <p className="login-description">
              Enter your credentials to access your workspace.
            </p>

            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label htmlFor="password">Password</label>
            <div className="password-field">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            {error && <p className="error">{String(error)}</p>}

            <button className="login-submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign in to CareDesk →'}
            </button>

            <div className="demo-box">
              <strong>Demo access</strong>
              <span>Email: admin@demo.com</span>
              <span>Password: Admin@123</span>
            </div>

            <div className="login-security">
              <span>🔒</span> Secure access to your healthcare workspace
            </div>
          </form>
        </section>

      </div>
    </div>
  );
}
