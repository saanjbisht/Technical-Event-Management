import { Routes, Route, Link, Navigate } from 'react-router-dom';
import AuthProvider, { useAuth } from './auth.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import VendorDash from './pages/vendor/VendorDash.jsx';
import ProductsMine from './pages/vendor/ProductsMine.jsx';
import Shop from './pages/user/Shop.jsx';
import Cart from './pages/user/Cart.jsx';
import Checkout from './pages/user/Checkout.jsx';
import OrdersUser from './pages/user/OrdersUser.jsx';
import AdminDash from './pages/admin/AdminDash.jsx';
import Memberships from './pages/admin/Memberships.jsx';
import VendorsAdmin from './pages/admin/VendorsAdmin.jsx';
import UsersAdmin from './pages/admin/UsersAdmin.jsx';
import VendorStatus from './pages/vendor/VendorStatus.jsx';

const Guard = ({ role, children }) => {
  const { auth } = useAuth();
  if (!auth) return <Navigate to="/login" />;
  if (role && auth.user.role !== role) return <Navigate to="/" />;
  return children;
};

function Nav() {
  const { auth, setAuth } = useAuth();
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link className="brand" to="/">
          <span className="brand-badge">EM</span>
          Event MS
        </Link>
        <nav className="toplinks">
          {!auth && (<>
            <Link to="/login">Login</Link>
            <Link to="/register">Sign Up</Link>
          </>)}

          {auth?.user.role==='vendor' && (
            <>
              <Link to="/vendor">Vendor</Link>
              <Link to="/vendor/products">My Products</Link>
            </>
          )}

          {auth?.user.role==='user' && (
            <>
              <Link to="/shop">Vendors</Link>
              <Link to="/cart">Cart</Link>
              <Link to="/orders">My Orders</Link>
            </>
          )}

          {auth?.user.role==='admin' && (
            <>
              <Link to="/admin">Admin</Link>
              <Link to="/admin/memberships">Memberships</Link>
              <Link to="/admin/vendors">Vendors</Link>
              <Link to="/admin/users">Users</Link>
            </>
          )}

          {auth && (
            <button className="btn btn-ghost" onClick={()=>setAuth(null)}>Logout</button>
          )}
        </nav>
      </div>
    </header>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Nav/>
      <section className="hero">
        <div className="container">
          <h1>Plan events with the best local vendors</h1>
          <p>Discover, compare, and book services for weddings, parties, and more.</p>
        </div>
      </section>
      <div className="container">
        <Routes>
          <Route path="/" element={<div className="card">Welcome to Event MS</div>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />

        <Route path="/vendor" element={<Guard role="vendor"><VendorDash/></Guard>} />
        <Route path="/vendor/products" element={<Guard role="vendor"><ProductsMine/></Guard>} />
        <Route path="/vendor/status" element={<Guard role="vendor"><VendorStatus/></Guard>} />

          <Route path="/shop" element={<Guard role="user"><Shop/></Guard>} />
          <Route path="/cart" element={<Guard role="user"><Cart/></Guard>} />
          <Route path="/checkout" element={<Guard role="user"><Checkout/></Guard>} />
          <Route path="/orders" element={<Guard role="user"><OrdersUser/></Guard>} />

          <Route path="/admin" element={<Guard role="admin"><AdminDash/></Guard>} />
          <Route path="/admin/memberships" element={<Guard role="admin"><Memberships/></Guard>} />
          <Route path="/admin/vendors" element={<Guard role="admin"><VendorsAdmin/></Guard>} />
          <Route path="/admin/users" element={<Guard role="admin"><UsersAdmin/></Guard>} />
        </Routes>
      </div>
    </AuthProvider>
  );
}
