import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "../index.css"
import Logo from "../assets/shared/desktop/logo.svg";

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

const Checkout: React.FC = () => {
  const navigate = useNavigate();
  
  const [cart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('audiophile-cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const shipping = 50;
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const grandTotal = totalAmount + shipping;

  return (
    <div style={{ backgroundColor: '#f1f1f1', minHeight: '100vh' }}>
      <header>
        <img src={Logo} alt="logo" />
        <nav className="nav-links">
          <a onClick={() => navigate("/")} className="nav-btn">Home</a>
          <a onClick={() => navigate("/headphones")} className="nav-btn">Headphones</a>
          <a onClick={() => navigate("/speakers")} className="nav-btn">Speakers</a>
          <a onClick={() => navigate("/earphones")} className="nav-btn">Earphones</a>
        </nav>
      </header>

      <main style={{ padding: '80px 165px', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px', alignItems: 'start' }}>
        <section style={{ background: 'white', padding: '48px', borderRadius: '8px' }}>
          <h1 style={{ marginBottom: '40px', color: 'black' }}>CHECKOUT</h1>
          
          <h3 style={{ color: '#D87D4A', fontSize: '13px', marginBottom: '16px', letterSpacing: '1px' }}>BILLING DETAILS</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
              <label style={{ fontWeight: 'bold', fontSize: '12px' }}>Name</label>
              <input type="text" placeholder="Alex Ward" style={{ padding: '18px', borderRadius: '8px', border: '1px solid #cfcfcf', outlineColor: '#D87D4A' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
              <label style={{ fontWeight: 'bold', fontSize: '12px' }}>Email Address</label>
              <input type="email" placeholder="alex@mail.com" style={{ padding: '18px', borderRadius: '8px', border: '1px solid #cfcfcf', outlineColor: '#D87D4A' }} />
            </div>
          </div>

          <h3 style={{ color: '#D87D4A', fontSize: '13px', marginBottom: '16px', letterSpacing: '1px' }}>SHIPPING INFO</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginBottom: '16px' }}>
            <label style={{ fontWeight: 'bold', fontSize: '12px' }}>Address</label>
            <input type="text" placeholder="1137 Williams Avenue" style={{ padding: '18px', borderRadius: '8px', border: '1px solid #cfcfcf', width: '100%', outlineColor: '#D87D4A' }} />
          </div>
        </section>

        <section style={{ background: 'white', padding: '32px', borderRadius: '8px' }}>
          <h3 style={{ marginBottom: '32px', fontSize: '18px', letterSpacing: '1.3px' }}>SUMMARY</h3>
          
          <div id="cart-items" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {cart.length > 0 ? (
              cart.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <img src={item.image} width="64" style={{ borderRadius: '8px' }} alt={item.name} />
                    <div>
                      <p style={{ margin: 0, fontWeight: 'bold' }}>{item.name.split(' ').slice(0, -1).join(' ')}</p>
                      <p style={{ margin: 0, opacity: 0.5 }}>$ {item.price.toLocaleString()}</p>
                    </div>
                  </div>
                  <div style={{ opacity: 0.5, fontWeight: 'bold' }}>x{item.quantity}</div>
                </div>
              ))
            ) : (
              <p style={{ opacity: 0.5 }}>Your cart is empty</p>
            )}
          </div>

          <div style={{ marginTop: '32px', display: 'grid', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <p style={{ opacity: 0.5, margin: 0 }}>TOTAL</p>
              <p style={{ fontWeight: 'bold', margin: 0 }}>$ {totalAmount.toLocaleString()}</p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <p style={{ opacity: 0.5, margin: 0 }}>SHIPPING</p>
              <p style={{ fontWeight: 'bold', margin: 0 }}>$ {shipping}</p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px' }}>
              <p style={{ opacity: 0.5, margin: 0 }}>GRAND TOTAL</p>
              <p style={{ color: '#D87D4A', fontWeight: 'bold', margin: 0 }}>$ {grandTotal.toLocaleString()}</p>
            </div>
          </div>
          
          <button 
            className="btn-orange" 
            style={{ width: '100%', marginTop: '32px' }}
            disabled={cart.length === 0}
            onClick={() => alert('Order Placed!')}
          >
            CONTINUE & PAY
          </button>
        </section>
      </main>
    </div>
  );
};

export default Checkout;