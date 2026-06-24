import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../auth';

export default function Register() {
  const { setAuth } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ role: 'user' });
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault();
    const { data } = await api.post('/auth/register', form);
    setAuth(data);
    const role = data?.user?.role;
    if (role === 'admin') navigate('/admin');
    else if (role === 'vendor') navigate('/vendor');
    else navigate('/shop');
  };
  return (
    <div className="container">
      <div className="panel" style={{padding:20}}>
        <form onSubmit={submit} className="grid" style={{gap:12}}>
          <h2 style={{margin:0}}>Create account</h2>
          <div className="form-row">
            <div>
              <label>Name</label>
              <input name="name" placeholder="Archita Saraswati" onChange={change}/>
            </div>
            <div>
              <label>Email</label>
              <input name="email" placeholder="you@example.com" onChange={change}/>
            </div>
          </div>
          <div className="form-row">
            <div>
              <label>Password</label>
              <input type="password" name="password" placeholder="••••••••" onChange={change}/>
            </div>
            <div>
              <label>Role</label>
              <select name="role" value={form.role} onChange={change}>
                <option value="user">User</option>
                <option value="vendor">Vendor</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>
          {form.role==='vendor' && (
            <div>
              <label>Category</label>
              <select name="category" onChange={change}>
                <option>Catering</option><option>Florist</option>
                <option>Decoration</option><option>Lighting</option>
              </select>
            </div>
          )}
          <div className="form-row">
            <button className="btn btn-primary" type="submit">Create Account</button>
            <a className="btn btn-ghost" href="/login">Have an account? Login</a>
          </div>
        </form>
      </div>
    </div>
  );
}
