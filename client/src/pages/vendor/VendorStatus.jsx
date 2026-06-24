import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../auth';
import api from '../../api';

export default function VendorStatus(){
  const { setAuth } = useAuth();
  const [orders,setOrders]=useState([]);

  useEffect(()=>{ (async()=>{
    const list = (await api.get('/orders/vendor')).data;
    setOrders(list);
  })(); },[]);

  const update = async (id, status)=>{
    await api.patch(`/orders/${id}/status`, { status });
    setOrders(o=> o.map(x=> x._id===id ? { ...x, status } : x ));
  };

  return (
    <div className="container" style={{padding:16}}>
      <div className="panel" style={{padding:16}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <Link className="btn btn-ghost" to="/">Home</Link>
          <h2 style={{margin:0}}>Product Status</h2>
          <button className="btn btn-ghost" onClick={()=>setAuth(null)}>LogOut</button>
        </div>
      </div>

      <div className="panel mt-16" style={{padding:16}}>
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>E-Mail</th>
              <th>Address</th>
              <th>Status</th>
              <th>Update</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o=> (
              <tr key={o._id}>
                <td>{o.user?.name}</td>
                <td>{o.user?.email}</td>
                <td>{o.shipping?.address || '-'}</td>
                <td><span className="badge blue">{o.status}</span></td>
                <td>
                  <div style={{display:'flex', gap:8}}>
                    {['Received','Ready for Shipping','Out for Delivery'].map(s=> (
                      <button key={s} className="btn" onClick={()=>update(o._id, s)}>{s}</button>
                    ))}
                  </div>
                </td>
                <td>
                  <button className="btn btn-ghost" onClick={()=>alert('Delete order not implemented')}>Delete</button>
                </td>
              </tr>
            ))}
            {orders.length===0 && (
              <tr><td colSpan={6}><span className="muted">No orders yet.</span></td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}


