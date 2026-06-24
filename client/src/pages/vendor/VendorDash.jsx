import { Link } from 'react-router-dom';
import { useAuth } from '../../auth';

export default function VendorDash(){
  const { auth, setAuth } = useAuth();
  return (
    <div className="container">
      <div className="panel" style={{padding:24}}>
        <div className="card" style={{textAlign:'center'}}>
          <h2 style={{margin:0}}>Welcome</h2>
          <p style={{margin:'4px 0 0'}}>{auth?.user?.name || 'Vendor'}</p>
        </div>

        <div style={{display:'flex', gap:24, justifyContent:'space-between', marginTop:24}}>
          <Link className="btn btn-ghost" style={{flex:'1 1 0'}} to="/vendor/products">Your Item</Link>
          <Link className="btn btn-ghost" style={{flex:'1 1 0'}} to="/vendor/products?intent=add">Add New Item</Link>
          <Link className="btn btn-ghost" style={{flex:'1 1 0'}} to="/vendor/status">Product Status</Link>
          <button className="btn btn-ghost" style={{flex:'1 1 0'}} onClick={()=>setAuth(null)}>LogOut</button>
        </div>
      </div>
    </div>
  );
}
