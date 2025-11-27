import React, { useEffect, useState } from 'react';
import { getAnalytics } from '../api';

export default function DashboardStats(){
  const [stats, setStats] = useState(null);

  useEffect(()=>{
    getAnalytics().then(res => setStats(res.data)).catch(console.error);
  }, []);

  if(!stats) return <div>Loading...</div>;

  return (
    <div>
      <h2>Dashboard</h2>
      <div>
        <strong>Total Products:</strong> {stats.overall.count}<br/>
        <strong>Average Price:</strong> {Number(stats.overall.avgPrice).toFixed(2)}<br/>
        <strong>Min Price:</strong> {stats.overall.minPrice}<br/>
        <strong>Max Price:</strong> {stats.overall.maxPrice}
      </div>

      <h3>Average Price by Category</h3>
      <ul>
        {stats.perCategory.map(c => (
          <li key={c._id}>{c._id}: avg {Number(c.avgPrice).toFixed(2)} ({c.count})</li>
        ))}
      </ul>
    </div>
  );
}
