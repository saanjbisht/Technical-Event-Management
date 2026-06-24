import { useEffect, useState } from 'react';
import api from '../../api';

export default function UsersAdmin(){
  const [list,setList]=useState([]); const [editing,setEditing]=useState(null); const [name,setName]=useState('');
  const load=async()=> setList((await api.get('/users')).data);
  useEffect(()=>{ load(); },[]);
  const save=async()=>{ await api.patch('/users/'+editing, { name }); setEditing(null); load(); };
  return (
    <div style={{padding:16}}>
      <h2>Users</h2>
      {list.map(u=>(
        <div className="card" key={u._id}>
          {editing===u._id ? (
            <>
              <input value={name} onChange={e=>setName(e.target.value)}/>
              <button onClick={save}>Update</button>
            </>
          ) : (
            <>
              <b>{u.name}</b> — {u.email}
              <button onClick={()=>{ setEditing(u._id); setName(u.name); }}>Edit</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
