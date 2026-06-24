import { useEffect, useState } from 'react';
import api from '../../api';

export default function OrdersUser(){
  const [list,setList]=useState([]);
  useEffect(()=>{ (async()=> setList((await api.get('/orders/mine')).data))(); },[]);
  return (
    <div style={{padding:16}}>
      <h2>My Orders</h2>
      {list.map(o=>(
        <div className="card" key={o._id}>
          <div>Vendor: <b>{o.vendor?.name}</b></div>
          <div>Status: <b>{o.status}</b></div>
          <div>Total: ₹{o.total}</div>
        </div>
      ))}
    </div>
  );
}
