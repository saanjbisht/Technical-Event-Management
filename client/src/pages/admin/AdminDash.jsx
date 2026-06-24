import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth';

export default function AdminDash(){
  const { setAuth } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="container">
      <div className="panel" style={{padding:24}}>
        {/* Top row: Home + Logout */}
        <div style={{display:'flex', justifyContent:'space-between'}}>
          <Link className="btn btn-ghost" to="/">Home</Link>
          <button className="btn btn-ghost" onClick={()=>{ setAuth(null); navigate('/login'); }}>LogOut</button>
        </div>
        {/* Welcome banner */}
        <div className="card" style={{textAlign:'center', marginTop:16}}>
          <h2 style={{margin:0}}>Welcome Admin</h2>
        </div>
        {/* Action buttons */}
        <div style={{display:'flex', justifyContent:'space-between', marginTop:24}}>
          <Link className="btn btn-ghost" style={{width:260}} to="/admin/users">Maintain User</Link>
          <Link className="btn btn-ghost" style={{width:260}} to="/admin/vendors">Maintain Vendor</Link>
        </div>
      </div>
    </div>
  );
}
