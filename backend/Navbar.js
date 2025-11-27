import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar(){
  return (
    <nav style={{ padding: '10px 20px', background:'#222', color:'#fff', display:'flex', gap:20 }}>
      <Link to="/" style={{ color:'#fff', textDecoration:'none' }}>Dashboard</Link>
      <Link to="/products" style={{ color:'#fff', textDecoration:'none' }}>Products</Link>
      <Link to="/products/new" style={{ color:'#fff', textDecoration:'none' }}>Add Product</Link>
    </nav>
  );
}
