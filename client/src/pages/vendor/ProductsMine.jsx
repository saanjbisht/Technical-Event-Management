import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api';
import { useAuth } from '../../auth';

export default function ProductsMine(){
  const { auth, setAuth } = useAuth();
  const [list,setList]=useState([]);
  const [form,setForm]=useState({ name:'', price:'', imageUrl:'' });
  const [submitting,setSubmitting]=useState(false);
  const [error,setError]=useState('');

  const load=async()=> setList((await api.get('/products/mine')).data);
  useEffect(()=>{ load(); },[]);

  const add=async e=>{
    e.preventDefault();
    setError('');
    try{
      setSubmitting(true);
      const payload = { ...form, price: Number(form.price) };
      await api.post('/products', payload);
      setForm({ name:'', price:'', imageUrl:'' });
      await load();
      alert('Product added');
    }catch(err){
      const msg = err?.response?.data?.message || 'Failed to add product';
      setError(msg);
      alert(msg);
    }finally{
      setSubmitting(false);
    }
  };
  const del=async id=>{ await api.delete('/products/'+id); load(); };

  return (
    <div className="container" style={{padding:16}}>
      {/* Top bar with welcome + tabs */}
      <div className="panel" style={{padding:16}}>
        <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', gap:12}}>
          <div className="card" style={{flex:1}}>
            <div style={{display:'flex', gap:8}}>
              <span style={{color:'#6b7280'}}>Welcome</span>
              <b>{auth?.user?.name || 'Vendor'}</b>
            </div>
          </div>
          <div style={{display:'flex', gap:12}}>
            <Link className="btn btn-ghost" to="/vendor/status">Product Status</Link>
            <button className="btn btn-ghost" onClick={()=>alert('Request item coming soon')}>Request Item</button>
            <a className="btn btn-ghost" href="#products" onClick={(e)=>{ e.preventDefault(); window.scrollTo({ top: document.body.scrollHeight, behavior:'smooth' }); }}>View Product</a>
            <button className="btn btn-ghost" onClick={()=>setAuth(null)}>Log Out</button>
          </div>
        </div>
      </div>

      {/* Two-column layout: Add item (left) | Product list (right) */}
      <div className="panel mt-24" style={{padding:16}}>
        <div className="grid" style={{gridTemplateColumns:'1fr 1.2fr', gap:18}}>
          {/* Left: Add product form */}
          <div className="card" style={{background:'#3b5998' && 'var(--card)'}}>
            <form onSubmit={add} className="grid" style={{gap:12}}>
              <div>
                <label>Product Name</label>
                <input required placeholder="Product name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})}/>
              </div>
              <div>
                <label>Product Price</label>
                <input required type="number" min="0" placeholder="0" value={form.price} onChange={e=>setForm({...form, price:e.target.value})}/>
              </div>
              <div>
                <label>Product Image</label>
                <input placeholder="https://..." value={form.imageUrl} onChange={e=>setForm({...form, imageUrl:e.target.value})}/>
              </div>
              {error && <div className="badge amber" style={{width:'fit-content'}}>{error}</div>}
              <div>
                <button className="btn btn-primary" disabled={submitting} type="submit">{submitting? 'Adding...' : 'Add The Product'}</button>
              </div>
            </form>
          </div>

          {/* Right: Product list with columns */}
          <div className="card">
            <table className="table">
              <thead>
                <tr>
                  <th style={{width:120}}>Product Image</th>
                  <th>Product Name</th>
                  <th style={{width:120}}>Product Price</th>
                  <th style={{width:180}}>Action</th>
                </tr>
              </thead>
              <tbody>
                {list.map(p=> (
                  <tr key={p._id}>
                    <td>{p.imageUrl ? <img alt={p.name} src={p.imageUrl} style={{width:64, height:64, objectFit:'cover', borderRadius:8}}/> : <span className="badge amber">No image</span>}</td>
                    <td>{p.name}</td>
                    <td>₹{p.price}</td>
                    <td>
                      <div style={{display:'flex', gap:8}}>
                        <button className="btn btn-ghost" onClick={()=>del(p._id)}>Delete</button>
                        <button className="btn" onClick={()=>alert('Update coming soon')}>Update</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {list.length===0 && (
                  <tr>
                    <td colSpan={4}>
                      <span className="muted">No products yet. Add your first product on the left.</span>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
