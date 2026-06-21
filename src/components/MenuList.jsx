import React from 'react';

export default function MenuList({ items, onAdd }) {
  return (
    <div style={styles.container}>
      <h2>Menu Items</h2>
      <div style={styles.grid}>
        {items.map(item => (
          <div key={item.id} style={styles.card}>
            <h3>{item.name}</h3>
            <span style={styles.tag}>{item.category}</span>
            <p style={styles.price}>₹{item.price}</p>
            <button onClick={() => onAdd(item)} style={styles.btn}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '15px' },
  card: { border: '1px solid #eee', padding: '15px', borderRadius: '6px', backgroundColor: '#fff', textAlign: 'center' },
  tag: { fontSize: '12px', color: '#777', backgroundColor: '#f0f0f0', padding: '2px 8px', borderRadius: '4px' },
  price: { fontSize: '18px', fontWeight: 'bold', color: '#007bff', margin: '10px 0' },
  btn: { backgroundColor: '#28a745', color: '#fff', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer', width: '100%', fontWeight: 'bold' }
};