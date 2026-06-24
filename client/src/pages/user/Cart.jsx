import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Cart(){
  const [cart,setCart]=useState(()=>JSON.parse(localStorage.getItem('ems_cart')||'[]'));
  const navigate = useNavigate();

  const total = useMemo(()=> cart.reduce((s,i)=> s + i.qty * i.price, 0), [cart]);

  const setQty = (idx, qty)=>{
    const c=[...cart]; c[idx].qty=qty; setCart(c); localStorage.setItem('ems_cart', JSON.stringify(c));
  };
  const remove = idx => {
    const c = cart.filter((_,i)=>i!==idx); setCart(c); localStorage.setItem('ems_cart', JSON.stringify(c));
  };

  const proceed = ()=>{
    if (!cart.length) return alert('Empty cart');
    localStorage.setItem('ems_vendor', cart[0].vendorId);
    navigate('/checkout');
  };

  return (
    <div className="container">
      <div className="panel" style={{padding:16}}>
        <h2 style={{marginTop:0}}>Cart</h2>
        {cart.length===0 && <p className="muted">Your cart is empty.</p>}
        <div className="grid">
          {cart.map((it,idx)=>(
            <div className="card" key={idx}>
              <h3 style={{marginTop:0}}>{it.name}</h3>
              <p><b>₹{it.price}</b></p>
              <div className="form-row">
                <input type="number" min="1" value={it.qty} onChange={e=>setQty(idx, +e.target.value)} />
                <button className="btn btn-ghost" onClick={()=>remove(idx)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
        <div className="card mt-16">Grand Total: <b>₹{total}</b></div>
        <div className="form-row mt-16">
          <button className="btn btn-primary" onClick={proceed}>Proceed to Checkout</button>
          <Link className="btn btn-ghost" to="/shop">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}
