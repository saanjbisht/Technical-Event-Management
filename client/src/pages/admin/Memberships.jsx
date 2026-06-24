import { useEffect, useState } from 'react';
import api from '../../api';

export default function Memberships(){
  const [list,setList]=useState([]); const [f,setF]=useState({title:'6 months',durationMonths:6,price:0});
  const load=async()=> setList((await api.get('/memberships')).data);
  useEffect(()=>{ load(); },[]);
  const add=async e=>{ e.preventDefault(); await api.post('/memberships',f); load(); };
  return (
    <div style={{padding:16}}>
      <h2>Memberships</h2>
      <form onSubmit={add} className="card">
        <input placeholder="Title" value={f.title} onChange={e=>setF({...f,title:e.target.value})}/>
        <input type="number" value={f.durationMonths} onChange={e=>setF({...f,durationMonths:+e.target.value})}/>
        <input type="number" value={f.price} onChange={e=>setF({...f,price:+e.target.value})}/>
        <button>Add</button>
      </form>
      <div className="grid">{list.map(m=><div className="card" key={m._id}>
        <b>{m.title}</b> — {m.durationMonths} months — ₹{m.price}
      </div>)}</div>
    </div>
  );
}
