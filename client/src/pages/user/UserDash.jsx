import { Link } from 'react-router-dom';
import { useAuth } from '../../auth';

export default function UserDash(){
  const { auth, setAuth } = useAuth();
  const categories = ['Catering','Florist','Decoration','Lighting'];
  return (
    <div className="container" style={{padding:16}}>
      <div className="panel" style={{padding:16}}>
        <div className="card" style={{textAlign:'center'}}>
          <h2 style={{margin:0}}>WELCOME USER</h2>
          <p style={{margin:'4px 0 0'}}>{auth?.user?.name}</p>
        </div>

        <div style={{display:'grid', gridTemplateColumns:'240px 1fr', gap:18, marginTop:16}}>
          {/* Left: Category dropdown-like panel */}
          <div className="card">
            <h3 style={{marginTop:0}}>Categories</h3>
            <div className="grid" style={{gap:8}}>
              {categories.map(c => (
                <Link key={c} className="btn btn-ghost" to={`/shop?category=${encodeURIComponent(c)}`}>{c}</Link>
              ))}
            </div>
          </div>

          {/* Right: Main buttons */}
          <div className="card" style={{display:'flex', flexDirection:'column', gap:24, alignItems:'center', justifyContent:'center', minHeight:280}}>
            <div style={{display:'flex', gap:24}}>
              <Link className="btn btn-ghost" to="/shop">Vendor</Link>
              <Link className="btn btn-ghost" to="/cart">Cart</Link>
              <Link className="btn btn-ghost" to="/orders">Guest List</Link>
              <Link className="btn btn-ghost" to="/orders">Order Status</Link>
            </div>
            <button className="btn btn-primary" onClick={()=>setAuth(null)}>LogOut</button>
          </div>
        </div>
      </div>
    </div>
  );
}


