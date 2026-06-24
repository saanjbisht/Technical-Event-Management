import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api';

export default function Checkout(){
  const [f,setF]=useState({ paymentMethod:'Cash' });
  const navigate=useNavigate();

  const change = e => setF({ ...f, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    const cart = JSON.parse(localStorage.getItem('ems_cart')||'[]');
    if (!cart.length) return alert('Empty cart');
    const vendorId = localStorage.getItem('ems_vendor');
    const items = cart.map(c=>({ productId: c.productId, qty: c.qty }));
    const { data } = await api.post('/orders', { items, vendorId, shipping: f });
    localStorage.removeItem('ems_cart');
    alert('Order placed #' + data._id);
    navigate('/orders');
  };

  return (
    <form onSubmit={submit} style={{padding:16}}>
      <h2>Checkout</h2>
      <input name="name" placeholder="Name" onChange={change}/>
      <input name="email" placeholder="Email" onChange={change}/>
      <input name="phone" placeholder="Phone" onChange={change}/>
      <input name="address" placeholder="Address" onChange={change}/>
      <input name="city" placeholder="City" onChange={change}/>
      <input name="state" placeholder="State" onChange={change}/>
      <input name="pinCode" placeholder="PIN Code" onChange={change}/>
      <select name="paymentMethod" value={f.paymentMethod} onChange={change}>
        <option>Cash</option><option>UPI</option>
      </select>
      <button>Order Now</button>
    </form>
  );
}
