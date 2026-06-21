import React from 'react';

export default function CartSummary({ cartItems, onAdd, onRemove }) {
  const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div style={styles.container}>
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p style={styles.emptyText}>Cart is empty</p>
      ) : (
        <div>
          {cartItems.map(item => (
            <div key={item.id} style={styles.row}>
              <div>
                <h4 style={{ margin: 0 }}>{item.name}</h4>
                <small style={{ color: '#666' }}>₹{item.price} x {item.quantity}</small>
              </div>
              <div style={styles.actions}>
                <button onClick={() => onRemove(item.id)} style={styles.minusBtn}>-</button>
                <span style={{ fontWeight: 'bold' }}>{item.quantity}</span>
                <button onClick={() => onAdd(item)} style={styles.plusBtn}>+</button>
              </div>
            </div>
          ))}
          <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '15px 0' }} />
          <div style={styles.totalRow}>
            <h3>Total:</h3>
            <h3>₹{totalAmount}</h3>
          </div>
          <button onClick={() => alert('Order Placed!')} style={styles.checkoutBtn}>Checkout</button>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', height: 'fit-content' },
  emptyText: { color: '#888', fontStyle: 'italic', marginTop: '15px' },
  row: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '15px 0' },
  actions: { display: 'flex', alignItems: 'center', gap: '8px' },
  minusBtn: { backgroundColor: '#dc3545', color: '#fff', border: 'none', padding: '2px 8px', borderRadius: '4px', cursor: 'pointer' },
  plusBtn: { backgroundColor: '#28a745', color: '#fff', border: 'none', padding: '2px 8px', borderRadius: '4px', cursor: 'pointer' },
  totalRow: { display: 'flex', justifyContent: 'space-between', margin: '10px 0' },
  checkoutBtn: { backgroundColor: '#007bff', color: '#fff', border: 'none', width: '100%', padding: '10px', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer', fontSize: '15px' }
};