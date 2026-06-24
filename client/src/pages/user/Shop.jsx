import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../api';
import { useAuth } from '../../auth';

export default function Shop(){
  const { auth, setAuth } = useAuth();
  const navigate = useNavigate();
  const [products,setProducts]=useState([]);
  const [vendorId,setVendorId]=useState('');
  const [vendors,setVendors]=useState([]);
  const [category,setCategory]=useState('');

  useEffect(()=>{ (async()=>{
    const all = (await api.get('/products')).data;
    setProducts(all);
    const uniq = Object.values(all.reduce((m,p)=> (m[p.vendor._id]=p.vendor, m), {}));
    setVendors(uniq);
  })(); },[]);

  const addToCart = (p)=>{
    const cart = JSON.parse(localStorage.getItem('ems_cart')||'[]');
    cart.push({ productId: p._id, price: p.price, vendorId: p.vendor._id, name: p.name, qty:1 });
    localStorage.setItem('ems_cart', JSON.stringify(cart));
    alert('Added to cart');
  };

  const byVendor = vendorId ? products.filter(p=>p.vendor._id===vendorId) : products;
  const filtered = category ? byVendor.filter(p=>p.vendor.category===category) : byVendor;

  return (
    <div className="container">
      <div className="panel" style={{padding:16}}>
        <div className="card" style={{textAlign:'center'}}>
          <h2 style={{margin:0}}>WELCOME USER</h2>
        </div>
        <div style={{display:'flex', gap:16, justifyContent:'space-between', marginTop:16}}>
          <Link className="btn btn-ghost" style={{flex:'1 1 0'}} to="/shop">Vendor</Link>
          <Link className="btn btn-ghost" style={{flex:'1 1 0'}} to="/cart">Cart</Link>
          <button className="btn btn-ghost" style={{flex:'1 1 0'}} onClick={()=>alert('Guest List coming soon')}>Guest List</button>
          <Link className="btn btn-ghost" style={{flex:'1 1 0'}} to="/orders">Order Status</Link>
        </div>
        <div style={{display:'flex', justifyContent:'center', marginTop:18}}>
          <button className="btn btn-primary" onClick={()=>{ setAuth(null); navigate('/login'); }}>LogOut</button>
        </div>
      </div>

      <div className="grid" style={{gridTemplateColumns:'240px 1fr', gap:18, marginTop:18}}>
        <div className="panel" style={{padding:12}}>
          <h3 style={{marginTop:4}}>Categories</h3>
          <div className="grid" style={{gap:8}}>
            {['Catering','Florist','Decoration','Lighting'].map(c=> (
              <button key={c} className="btn" style={{justifyContent:'flex-start'}} onClick={()=>setCategory(category===c ? '' : c)}>
                {category===c ? '✓ ' : ''}{c}
              </button>
            ))}
            <button className="btn btn-ghost" onClick={()=>setCategory('')}>Clear</button>
          </div>
        </div>

        <div>
          <div className="panel" style={{padding:16}}>
            <div className="form-row">
              <div>
                <label>Filter by Vendor</label>
                <select value={vendorId} onChange={e=>setVendorId(e.target.value)}>
                  <option value="">All</option>
                  {vendors.map(v=><option key={v._id} value={v._id}>{v.name} ({v.category})</option>)}
                </select>
              </div>
              <div style={{alignSelf:'end'}}>
                <span className="badge blue">{filtered.length} products</span>
              </div>
            </div>
          </div>

          <div className="grid grid-3 mt-16">
            {filtered.map(p=> (
              <div className="card" key={p._id}>
                <h3>{p.name}</h3>
                <p>Vendor: {p.vendor.name}</p>
                <p><b>₹{p.price}</b></p>
                <button className="btn btn-primary" onClick={()=>addToCart(p)}>Add to Cart</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
