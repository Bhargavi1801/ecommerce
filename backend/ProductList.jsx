import React, { useEffect, useState } from 'react';
import { fetchProducts, deleteProduct } from '../api';
import { useNavigate } from 'react-router-dom';

export default function ProductList(){
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({category:'',minPrice:'',maxPrice:'',search:''});
  const navigate = useNavigate();

  const load = async () => {
    const res = await fetchProducts(filters);
    setProducts(res.data.data || res.data);
  };

  useEffect(()=>{ load(); }, []); // initial load

  const applyFilters = async () => {
    const res = await fetchProducts(filters);
    setProducts(res.data.data);
  };

  const onDelete = async (id) => {
    if(!window.confirm('Delete product?')) return;
    await deleteProduct(id);
    load();
  };

  return (
    <div>
      <h2>Products</h2>
      <div style={{ marginBottom: 12 }}>
        <input placeholder="search" value={filters.search} onChange={e=>setFilters({...filters,search:e.target.value})}/>
        <input placeholder="category" value={filters.category} onChange={e=>setFilters({...filters,category:e.target.value})}/>
        <input placeholder="minPrice" value={filters.minPrice} type="number" onChange={e=>setFilters({...filters,minPrice:e.target.value})}/>
        <input placeholder="maxPrice" value={filters.maxPrice} type="number" onChange={e=>setFilters({...filters,maxPrice:e.target.value})}/>
        <button onClick={applyFilters}>Apply</button>
      </div>

      <table border="1" cellPadding="8" style={{ width:'100%', borderCollapse:'collapse' }}>
        <thead><tr><th>Name</th><th>Category</th><th>Price</th><th>In Stock</th><th>Actions</th></tr></thead>
        <tbody>
        {products && products.map(p => (
          <tr key={p._id}>
            <td>{p.name}</td>
            <td>{p.category}</td>
            <td>{p.price}</td>
            <td>{p.inStock ? 'Yes' : 'No'}</td>
            <td>
              <button onClick={()=>navigate(`/products/edit/${p._id}`)}>Edit</button>
              <button onClick={()=>onDelete(p._id)}>Delete</button>
            </td>
          </tr>
        ))}
        </tbody>
      </table>
    </div>
  );
}
