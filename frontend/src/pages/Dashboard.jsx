/** import React,{useEffect} from 'react';import {useDispatch,useSelector} from 'react-redux';import {fetchPatients} from '../features/patients/patientSlice';import {fetchBills} from '../features/billing/billingSlice';export default function Dashboard(){const d=useDispatch(),p=useSelector(s=>s.patients.items),b=useSelector(s=>s.billing.items);useEffect(()=>{d(fetchPatients());d(fetchBills())},[d]);const paid=b.filter(x=>x.paymentStatus==='Paid').reduce((a,x)=>a+Number(x.totalAmount),0),pending=b.filter(x=>x.paymentStatus==='Pending').reduce((a,x)=>a+Number(x.totalAmount),0);return <><h1>Dashboard</h1><section className="stats"><article><span>Total Patients</span><strong>{p.length}</strong></article><article><span>Total Bills</span><strong>{b.length}</strong></article><article><span>Total Paid</span><strong>₹{paid.toFixed(2)}</strong></article><article><span>Pending Amount</span><strong>₹{pending.toFixed(2)}</strong></article></section><h2>Recently added patients</h2><div className="panel">{p.slice(0,5).map(x=><p key={x.id}>{x.name} · {x.phone}</p>)}{!p.length&&'No patients added yet.'}</div></>}
**/

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPatients } from '../features/patients/patientSlice';
import { fetchBills } from '../features/billing/billingSlice';

export default function Dashboard() {
  const dispatch = useDispatch();

  const patients = useSelector(s => s.patients.items);
  const bills = useSelector(s => s.billing.items);

  useEffect(() => {
    dispatch(fetchPatients());
    dispatch(fetchBills());
  }, [dispatch]);

  const paidBills = bills.filter(b => b.paymentStatus === 'Paid');
  const pendingBills = bills.filter(b => b.paymentStatus === 'Pending');

  const paid = paidBills.reduce(
    (sum, b) => sum + Number(b.totalAmount || 0), 0
  );

  const pending = pendingBills.reduce(
    (sum, b) => sum + Number(b.totalAmount || 0), 0
  );

  const totalRevenue = paid + pending;
  const paidPercent = totalRevenue > 0
    ? (paid / totalRevenue) * 100
    : 0;

  const recentPatients = [...patients]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const stats = [
    {
      title: 'Total Patients',
      value: patients.length,
      icon: '♙',
      color: 'blue',
      note: 'Registered patients'
    },
    {
      title: 'Total Bills',
      value: bills.length,
      icon: '▤',
      color: 'purple',
      note: 'Generated bills'
    },
    {
      title: 'Total Paid',
      value: `₹${paid.toFixed(2)}`,
      icon: '✓',
      color: 'green',
      note: 'Successfully collected'
    },
    {
      title: 'Pending Amount',
      value: `₹${pending.toFixed(2)}`,
      icon: '◷',
      color: 'orange',
      note: 'Awaiting payment'
    }
  ];

  return (
    <div className="dashboard-page">

      <div className="welcome-section">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Here's what's happening in your healthcare workspace.</p>
        </div>
        <div className="dashboard-date">
          {new Date().toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
          })}
        </div>
      </div>

      <section className="stats">
        {stats.map((item, index) => (
          <article className="stat-card" key={item.title}>
            <div className="stat-top">
              <span>{item.title}</span>
              <div className={`stat-icon ${item.color}`}>
                {item.icon}
              </div>
            </div>

            <strong>{item.value}</strong>
            <small>{item.note}</small>
          </article>
        ))}
      </section>

      <section className="dashboard-grid">

        <div className="panel revenue-panel">
          <div className="section-heading">
            <div>
              <h3>Billing Overview</h3>
              <p>Payment collection summary</p>
            </div>
            <span className="overview-tag">Overview</span>
          </div>

          <div className="revenue-total">
            ₹{totalRevenue.toFixed(2)}
          </div>
          <span className="muted-text">Total bill amount</span>

          <div className="progress-track">
            <div
              className="progress-paid"
              style={{ width: `${paidPercent}%` }}
            />
          </div>

          <div className="revenue-legend">
            <div>
              <span className="legend-dot green-dot" />
              <span>Paid</span>
              <strong>₹{paid.toFixed(2)}</strong>
            </div>
            <div>
              <span className="legend-dot orange-dot" />
              <span>Pending</span>
              <strong>₹{pending.toFixed(2)}</strong>
            </div>
          </div>
        </div>

        <div className="panel payment-panel">
          <div className="section-heading">
            <div>
              <h3>Payment Status</h3>
              <p>Bill status distribution</p>
            </div>
          </div>

          <div className="payment-counts">
            <div className="payment-count">
              <span className="legend-dot green-dot" />
              <div>
                <strong>{paidBills.length}</strong>
                <small>Paid bills</small>
              </div>
            </div>

            <div className="payment-count">
              <span className="legend-dot orange-dot" />
              <div>
                <strong>{pendingBills.length}</strong>
                <small>Pending bills</small>
              </div>
            </div>
          </div>

          <div className="status-total">
            {bills.length} total bills recorded
          </div>
        </div>

      </section>

      <section className="panel recent-panel">
        <div className="section-heading">
          <div>
            <h3>Recently Added Patients</h3>
            <p>Latest patient registrations</p>
          </div>
          <span className="overview-tag">
            {patients.length} Patients
          </span>
        </div>

        {recentPatients.length > 0 ? (
          <div className="tablewrap">
            <table>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Age</th>
                  <th>Gender</th>
                  <th>Phone</th>
                  <th>Registration Date</th>
                </tr>
              </thead>

              <tbody>
                {recentPatients.map(patient => (
                  <tr key={patient.id}>
                    <td>
                      <div className="patient-name-cell">
                        <span className="patient-avatar">
                          {patient.name?.charAt(0)?.toUpperCase()}
                        </span>
                        <strong>{patient.name}</strong>
                      </div>
                    </td>
                    <td>{patient.age}</td>
                    <td>{patient.gender}</td>
                    <td>{patient.phone}</td>
                    <td>
                      {patient.createdAt
                        ? new Date(patient.createdAt).toLocaleDateString('en-IN')
                        : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">♙</div>
            <strong>No patients registered yet</strong>
            <p>New patient registrations will appear here.</p>
          </div>
        )}
      </section>

    </div>
  );
}
