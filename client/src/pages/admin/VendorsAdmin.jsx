import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth';
import api from '../../api';

export default function VendorsAdmin(){
  const { setAuth } = useAuth();
  const navigate = useNavigate();
  const [list,setList]=useState([]); const [mems,setMems]=useState([]);
  const load=async()=> setList((await api.get('/vendors')).data);
  useEffect(()=>{ load(); (async()=> setMems((await api.get('/memberships')).data))(); },[]);
  const assign = async (id, membershipId)=>{ await api.patch('/vendors/'+id, { membershipId }); load(); };
  return (
    <div className="container" style={{padding:16}}>
      <div className="panel" style={{padding:16}}>
        <div style={{display:'flex', justifyContent:'space-between'}}>
          <Link className="btn btn-ghost" to="/admin">Home</Link>
          <button className="btn btn-ghost" onClick={()=>{ setAuth(null); navigate('/login'); }}>LogOut</button>
        </div>
      </div>

      <div className="panel mt-16" style={{padding:16}}>
        <div style={{display:'grid', gridTemplateColumns:'220px 1fr 1fr', gap:18}}>
          <div>
            <div className="card" style={{marginBottom:12}}>Membership</div>
            <div className="card">User Management</div>
          </div>
          <div>
            <button className="btn btn-primary" style={{width:180}}>Add</button>
            <div style={{height:12}}/>
            <button className="btn" style={{width:180}}>Update</button>
          </div>
          <div>
            <button className="btn btn-primary" style={{width:180}}>Add</button>
            <div style={{height:12}}/>
            <button className="btn" style={{width:180}}>Update</button>
          </div>
        </div>
      </div>

      <div className="panel mt-16" style={{padding:16}}>
        <h3 style={{marginTop:0}}>Vendors</h3>
        {list.map(v=>(
          <div className="card" key={v._id}>
            <b>{v.name}</b> — {v.email} — {v.category}
            <div>Membership: {v.membership?.title || '—'}</div>
            <select onChange={e=>assign(v._id, e.target.value)} defaultValue="">
              <option value="" disabled>Assign Membership</option>
              {mems.map(m=><option key={m._id} value={m._id}>{m.title}</option>)}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}
