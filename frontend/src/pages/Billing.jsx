/**import React,{useEffect,useState} from 'react';import {useDispatch,useSelector} from 'react-redux';import {fetchBills,createBill,payBill} from '../features/billing/billingSlice';import {fetchPatients} from '../features/patients/patientSlice';import {api} from '../app/api';export default function Billing(){const d=useDispatch(),b=useSelector(s=>s.billing.items),patients=useSelector(s=>s.patients.items),[f,setF]=useState({patientId:'',description:'Consultation',amount:'',tax:'0'}),[msg,setMsg]=useState('');useEffect(()=>{d(fetchBills());d(fetchPatients())},[d]);async function add(e){e.preventDefault();await d(createBill({...f,amount:Number(f.amount),tax:Number(f.tax)}));d(fetchBills());setF({...f,amount:''});}async function pay(id){try{const order=(await d(payBill(id)).unwrap());if(!window.Razorpay){await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='https://checkout.razorpay.com/v1/checkout.js';s.onload=resolve;s.onerror=reject;document.body.appendChild(s);});}const r=new window.Razorpay({key:order.keyId,amount:order.amount,currency:order.currency,name:'CareDesk',description:'Patient bill payment',order_id:order.orderId,handler:async response=>{await api.post('/payments/verify',response);setMsg('Payment verified successfully');d(fetchBills());},modal:{ondismiss:()=>setMsg('Checkout closed')}});r.open();}catch(e){setMsg(e.response?.data?.message||e.message||'Payment could not be started');}}return <><h1>Patient Billing</h1><form className="panel formgrid" onSubmit={add}><h3>Create bill</h3><label>Patient<select required value={f.patientId} onChange={e=>setF({...f,patientId:e.target.value})}><option value="">Select patient</option>{patients.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label><label>Description<input required value={f.description} onChange={e=>setF({...f,description:e.target.value})}/></label><label>Amount (₹)<input required type="number" min="0.01" step="0.01" value={f.amount} onChange={e=>setF({...f,amount:e.target.value})}/></label><label>Tax (₹)<input required type="number" min="0" step="0.01" value={f.tax} onChange={e=>setF({...f,tax:e.target.value})}/></label><button>Create bill</button></form>{msg&&<p>{msg}</p>}<div className="panel tablewrap"><table><thead><tr><th>Patient</th><th>Description</th><th>Amount</th><th>Tax</th><th>Total</th><th>Status</th><th>Action</th></tr></thead><tbody>{b.map(x=><tr key={x.id}><td>{x.patient?.name||x.patientId}</td><td>{x.description}</td><td>₹{Number(x.amount).toFixed(2)}</td><td>₹{Number(x.tax).toFixed(2)}</td><td>₹{Number(x.totalAmount).toFixed(2)}</td><td><span className={x.paymentStatus==='Paid'?'paid':'pending'}>{x.paymentStatus}</span></td><td>{x.paymentStatus!=='Paid'&&<button className="small" onClick={()=>pay(x.id)}>Pay bill</button>}</td></tr>)}</tbody></table>{!b.length&&'No bills created yet.'}</div></>}
**/

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  fetchBills,
  createBill,
  mockPayBill,
} from '../features/billing/billingSlice';

import { fetchPatients } from '../features/patients/patientSlice';

export default function Billing() {
  const d = useDispatch();

  const b = useSelector((s) => s.billing.items);
  const patients = useSelector((s) => s.patients.items);
  const paymentLoading = useSelector((s) => s.billing.paymentLoading);

  const [f, setF] = useState({
    patientId: '',
    description: 'Consultation',
    amount: '',
    tax: '0',
  });

  const [msg, setMsg] = useState('');

  useEffect(() => {
    d(fetchBills());
    d(fetchPatients());
  }, [d]);

  async function add(e) {
    e.preventDefault();
    setMsg('');

    const result = await d(
      createBill({
        ...f,
        amount: Number(f.amount),
        tax: Number(f.tax),
      })
    );

    if (createBill.fulfilled.match(result)) {
      await d(fetchBills());
      setF({ ...f, amount: '' });
      setMsg('Bill created successfully');
    } else {
      setMsg(result.error?.message || 'Could not create bill');
    }
  }

  async function pay(id) {
    const result = window.confirm(
      'Click OK for successful demo payment. Click Cancel for failed payment.'
    );

    try {
      const response = await d(
        mockPayBill({
          billId: id,
          result: result ? 'success' : 'failure',
        })
      ).unwrap();

      setMsg(response.message);
      await d(fetchBills());
    } catch (e) {
      setMsg(e.response?.data?.message || e.message || 'Payment failed');
    }
  }

  return (
    <>
      <h1>Patient Billing</h1>

      <form className="panel formgrid" onSubmit={add}>
        <h3>Create bill</h3>

        <label>
          Patient
          <select
            required
            value={f.patientId}
            onChange={(e) => setF({ ...f, patientId: e.target.value })}
          >
            <option value="">Select patient</option>
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Description
          <input
            required
            value={f.description}
            onChange={(e) => setF({ ...f, description: e.target.value })}
          />
        </label>

        <label>
          Amount (₹)
          <input
            required
            type="number"
            min="0.01"
            step="0.01"
            value={f.amount}
            onChange={(e) => setF({ ...f, amount: e.target.value })}
          />
        </label>

        <label>
          Tax (₹)
          <input
            required
            type="number"
            min="0"
            step="0.01"
            value={f.tax}
            onChange={(e) => setF({ ...f, tax: e.target.value })}
          />
        </label>

        <button type="submit">Create bill</button>
      </form>

      {msg && <p>{msg}</p>}

      <div className="panel tablewrap">
        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Tax</th>
              <th>Total</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {b.map((x) => (
              <tr key={x.id}>
                <td>{x.patient?.name || x.patientId}</td>
                <td>{x.description}</td>
                <td>₹{Number(x.amount).toFixed(2)}</td>
                <td>₹{Number(x.tax).toFixed(2)}</td>
                <td>₹{Number(x.totalAmount).toFixed(2)}</td>

                <td>
                  <span className={x.paymentStatus === 'Paid' ? 'paid' : 'pending'}>
                    {x.paymentStatus}
                  </span>
                </td>

                <td>
                  {x.paymentStatus !== 'Paid' && (
                    <button
                      className="small"
                      disabled={paymentLoading}
                      onClick={() => pay(x.id)}
                    >
                      {paymentLoading ? 'Processing...' : 'Pay bill'}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!b.length && 'No bills created yet.'}
      </div>
    </>
  );
}
