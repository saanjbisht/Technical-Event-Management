import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../auth';

export default function Login() {
  const { setAuth } = useAuth();
  const navigate = useNavigate();
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const [role,setRole]=useState('user');
  const [submitting,setSubmitting]=useState(false);
  const [error,setError]=useState('');
  const submit = async (e)=> {
    e.preventDefault();
    setError('');
    try{
      setSubmitting(true);
      const { data } = await api.post('/auth/login', { email: email.trim(), password });
      setAuth(data);
      const actualRole = data?.user?.role;
      if (role && actualRole && role !== actualRole) {
        setError(`Selected role (${role}) does not match your account (${actualRole}).`);
        return;
      }
      if (actualRole === 'admin') navigate('/admin');
      else if (actualRole === 'vendor') navigate('/vendor');
      else navigate('/shop');
    }catch(err){
      const msg = err?.response?.data?.message || 'Login failed';
      setError(msg);
      alert(msg);
    }finally{
      setSubmitting(false);
    }
  };
  return (
    <div className="container">
      <div className="panel" style={{padding:20}}>
        {/* Top bar: CHART / BACK */}
        <div style={{display:'flex', justifyContent:'space-between'}}>
          <a className="btn btn-ghost" href="#">CHART</a>
          <a className="btn btn-ghost" href="/">BACK</a>
        </div>

        {/* Title */}
        <div className="card" style={{textAlign:'center', marginTop:12}}>
          <h2 style={{margin:0}}>Event Management System</h2>
        </div>

        {/* Vendor Login layout */}
        <form onSubmit={submit} className="grid" style={{gap:16, marginTop:16}}>
          <div className="form-row">
            <div className="card" style={{padding:'10px 12px'}}><b>User Id</b></div>
            <input required placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} />
          </div>
          <div className="form-row">
            <div className="card" style={{padding:'10px 12px'}}><b>Password</b></div>
            <input required placeholder="••••••••" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          </div>

          {/* Role selection */}
          <div className="form-row">
            <div className="card" style={{padding:'10px 12px'}}><b>Role</b></div>
            <select value={role} onChange={e=>setRole(e.target.value)}>
              <option value="user">User</option>
              <option value="vendor">Vendor</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {error && <div className="badge amber" style={{width:'fit-content'}}>{error}</div>}
          <div style={{display:'flex', gap:16, justifyContent:'center'}}>
            <button type="button" className="btn btn-ghost" onClick={()=>{ setEmail(''); setPassword(''); }}>Cancel</button>
            <button className="btn btn-primary" disabled={submitting} type="submit">{submitting ? 'Logging in…' : 'Login'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
