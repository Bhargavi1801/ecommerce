import React, { useEffect, useState } from 'react';
import { createProduct, updateProduct, fetchProducts } from '../api';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

export default function ProductForm({ editMode }) {
  const [form, setForm] = useState({ name:'', description:'', price:0, category:'', inStock:true });
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(()=>{
    if(editMode && id){
      // fetch single product
      axios.get(`${process.env.REACT_APP_API_BASE || 'http://localhost:5000/api'}/products/${id}`)
        .then(res => setForm(res.data))
        .catch(console.error);
    }
  }, [editMode, id]);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if(editMode) {
        await updateProduct(id, form);
      } else {
        await createProduct(form);
      }
      navigate('/products');
    } catch (err) { console.error(err); alert('Error saving'); }
  };

  return (
    <div>
      <h2>{editMode ? 'Edit' : 'Add'} Product</h2>
      <form onSubmit={onSubmit} style={{ display:'grid', gap:8, maxWidth:400 }}>
        <input required placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
        <input required type="number" placeholder="Price" value={form.price} onChange={e=>setForm({...form,price:parseFloat(e.target.value)})} />
        <input required placeholder="Category" value={form.category} onChange={e=>setForm({...form,category:e.target.value})} />
        <label>
          In Stock:
          <input type="checkbox" checked={form.inStock} onChange={e=>setForm({...form,inStock:e.target.checked})} />
        </label>
        <div>
          <button type="submit">Save</button>
          <button type="button" onClick={()=>navigate('/products')}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
