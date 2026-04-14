import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import "../index.css";

import Logo from "../assets/shared/desktop/logo.svg";
import CartIcon from "../assets/shared/desktop/icon-cart.svg";
import YX1MainImg from "../assets/product-yx1-earphones/desktop/image-product.jpg";
import YX1CartImg from "../assets/cart/image-yx1-earphones.jpg";
import YX1Gallery1 from "../assets/product-yx1-earphones/desktop/image-gallery-1.jpg";
import YX1Gallery2 from "../assets/product-yx1-earphones/desktop/image-gallery-2.jpg";
import YX1Gallery3 from "../assets/product-yx1-earphones/desktop/image-gallery-3.jpg";
import MarkIRelated from "../assets/shared/desktop/image-xx99-mark-one-headphones.jpg";
import XX59Related from "../assets/shared/desktop/image-xx59-headphones.jpg";
import ZX9Related from "../assets/shared/desktop/image-zx9-speaker.jpg";
import CategoryHeadphones from "../assets/shared/desktop/image-category-thumbnail-headphones.png";
import CategorySpeakers from "../assets/shared/desktop/image-category-thumbnail-speakers.png";
import CategoryEarphones from "../assets/shared/desktop/image-category-thumbnail-earphones.png";
import IconFacebook from "../assets/shared/desktop/icon-facebook.svg";
import IconTwitter from "../assets/shared/desktop/icon-twitter.svg";
import IconInstagram from "../assets/shared/desktop/icon-instagram.svg";

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

const ProductYX1: React.FC = () => {
  const navigate = useNavigate();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('audiophile-cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('audiophile-cart', JSON.stringify(cart));
  }, [cart]);

  const toggleCart = () => setIsCartOpen(!isCartOpen);
  const clearCart = () => setCart([]);

  const addToCart = () => {
    const product = {
      id: 'yx1',
      name: 'YX1',
      price: 599,
      image: YX1CartImg,
      quantity: 1
    };

    setCart(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, product];
    });
  };

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <>
      <header>
        <img src={Logo} alt="logo" />
        <nav className="nav-links">
          <a href="/" onClick={(e) => handleNavigation(e, "/")}>Home</a>
          <a href="/headphones" onClick={(e) => handleNavigation(e, "/headphones")}>Headphones</a>
          <a href="/speakers" onClick={(e) => handleNavigation(e, "/speakers")}>Speakers</a>
          <a href="/earphones" onClick={(e) => handleNavigation(e, "/earphones")}>Earphones</a>
        </nav>
        <div className="cart-icon" onClick={toggleCart} style={{ cursor: 'pointer', position: 'relative' }}>
          <img src={CartIcon} alt="cart" />
          {totalItems > 0 && (
            <span style={{
              position: 'absolute',
              top: '-10px',
              right: '-10px',
              backgroundColor: '#D87D4A',
              color: 'white',
              borderRadius: '50%',
              padding: '2px 6px',
              fontSize: '12px'
            }}>
              {totalItems}
            </span>
          )}
        </div>
      </header>

      <main style={{ padding: '80px 165px' }}>
        <a href="/earphones" onClick={(e) => handleNavigation(e, "/earphones")} style={{ textDecoration: 'none', color: 'black', opacity: 0.5, display: 'block', marginBottom: '56px' }}>Go Back</a>

        <section className="product-main-grid" style={{ padding: 0, marginBottom: '160px' }}>
          <img src={YX1MainImg} className="product-image" alt="YX1 Earphones" />
          <div>
            <span className="new-product-label">NEW PRODUCT</span>
            <h1>YX1 WIRELESS EARPHONES</h1>
            <p style={{ opacity: 0.5, margin: '32px 0' }}>Tailor your listening experience with bespoke dynamic drivers from the new YX1 Wireless Earphones. Enjoy incredible high-fidelity sound even in the noisiest environments with its active noise cancellation feature.</p>
            <p style={{ fontWeight: 'bold', fontSize: '18px', marginBottom: '47px' }}>$ 599</p>
            <button className="btn-orange" onClick={addToCart}>ADD TO CART</button>
          </div>
        </section>

        <section className="product-features-section" style={{ padding: 0, marginBottom: '160px' }}>
          <div className="features-content">
            <h2 style={{ marginBottom: '32px' }}>FEATURES</h2>
            <p style={{ marginBottom: '24px' }}>Experience unrivaled natural sound with the new YX1 Wireless Earphones. Using ultra-thin yet incredibly strong diaphragms, the YX1 delivers exceptionally clean and detailed audio.</p>
            <p>Whether you're on a train or in a busy office, the active noise cancellation ensures that your music remains the focus. With 20 hours of battery life and a compact charging case, the YX1 is designed to go wherever you do.</p>
          </div>
          <div className="in-the-box">
            <h2 style={{ marginBottom: '32px' }}>IN THE BOX</h2>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '8px' }}><span style={{ color: '#D87D4A', marginRight: '24px', fontWeight: 'bold' }}>2x</span> <p style={{ display: 'inline', opacity: 0.5 }}>Earphone Unit</p></li>
              <li style={{ marginBottom: '8px' }}><span style={{ color: '#D87D4A', marginRight: '24px', fontWeight: 'bold' }}>6x</span> <p style={{ display: 'inline', opacity: 0.5 }}>Multi-size Earplugs</p></li>
              <li style={{ marginBottom: '8px' }}><span style={{ color: '#D87D4A', marginRight: '24px', fontWeight: 'bold' }}>1x</span> <p style={{ display: 'inline', opacity: 0.5 }}>User Manual</p></li>
              <li style={{ marginBottom: '8px' }}><span style={{ color: '#D87D4A', marginRight: '24px', fontWeight: 'bold' }}>1x</span> <p style={{ display: 'inline', opacity: 0.5 }}>USB-C Charging Cable</p></li>
              <li style={{ marginBottom: '8px' }}><span style={{ color: '#D87D4A', marginRight: '24px', fontWeight: 'bold' }}>1x</span> <p style={{ display: 'inline', opacity: 0.5 }}>Travel Case</p></li>
            </ul>
          </div>
        </section>

        <section className="product-gallery">
          <img src={YX1Gallery1} className="gallery-1" alt="gallery 1" />
          <img src={YX1Gallery2} className="gallery-2" alt="gallery 2" />
          <img src={YX1Gallery3} className="gallery-3" alt="gallery 3" />
        </section>

        <section className="related-products" style={{ marginBottom: '160px', textAlign: 'center' }}>
          <h2 style={{ marginBottom: '64px' }}>YOU MAY ALSO LIKE</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px' }}>
            <div>
              <img src={MarkIRelated} style={{ width: '100%', borderRadius: '8px', marginBottom: '40px' }} alt="XX99 Mark I" />
              <h3 style={{ fontSize: '24px', marginBottom: '32px' }}>XX99 MARK I</h3>
              <button className="btn-orange" onClick={() => navigate('/product-xx99-mark-one-headphones')}>SEE PRODUCT</button>
            </div>
            <div>
              <img src={XX59Related} style={{ width: '100%', borderRadius: '8px', marginBottom: '40px' }} alt="XX59" />
              <h3 style={{ fontSize: '24px', marginBottom: '32px' }}>XX59</h3>
              <button className="btn-orange" onClick={() => navigate('/product-xx59-headphones')}>SEE PRODUCT</button>
            </div>
            <div>
              <img src={ZX9Related} style={{ width: '100%', borderRadius: '8px', marginBottom: '40px' }} alt="ZX9 Speaker" />
              <h3 style={{ fontSize: '24px', marginBottom: '32px' }}>ZX9 SPEAKER</h3>
              <button className="btn-orange" onClick={() => navigate('/product-zx9-speaker')}>SEE PRODUCT</button>
            </div>
          </div>
        </section>
      </main>

      <section className="category-cards-container">
        <div className="category-card">
          <img src={CategoryHeadphones} alt="Headphones" />
          <h3>HEADPHONES</h3>
          <a href="/headphones" onClick={(e) => handleNavigation(e, "/headphones")} style={{ color: '#D87D4A', textDecoration: 'none', fontWeight: 700 }}>SHOP &gt;</a>
        </div>
        <div className="category-card">
          <img src={CategorySpeakers} alt="Speakers" />
          <h3>SPEAKERS</h3>
          <a href="/speakers" onClick={(e) => handleNavigation(e, "/speakers")} style={{ color: '#D87D4A', textDecoration: 'none', fontWeight: 700 }}>SHOP &gt;</a>
        </div>
        <div className="category-card">
          <img src={CategoryEarphones} alt="Earphones" />
          <h3>EARPHONES</h3>
          <a href="/earphones" onClick={(e) => handleNavigation(e, "/earphones")} style={{ color: '#D87D4A', textDecoration: 'none', fontWeight: 700 }}>SHOP &gt;</a>
        </div>
      </section>

      <footer>
        <div className="footer-top">
          <img src={Logo} alt="logo" />
          <nav className="nav-links" style={{ margin: 0 }}>
            <a href="/" onClick={(e) => handleNavigation(e, "/")}>Home</a>
            <a href="/headphones" onClick={(e) => handleNavigation(e, "/headphones")}>Headphones</a>
            <a href="/speakers" onClick={(e) => handleNavigation(e, "/speakers")}>Speakers</a>
            <a href="/earphones" onClick={(e) => handleNavigation(e, "/earphones")}>Earphones</a>
          </nav>
        </div>
        <p className="footer-desc">Audiophile is an all in one stop to fulfill your audio needs. We're a small team of music lovers and sound specialists who are devoted to helping you get the most out of personal audio.</p>
        <div className="footer-bottom">
          <p style={{ opacity: 0.5 }}>Copyright 2021. All Rights Reserved</p>
          <div className="social-links">
            <img src={IconFacebook} style={{ marginLeft: '16px', cursor: 'pointer' }} alt="facebook" />
            <img src={IconTwitter} style={{ marginLeft: '16px', cursor: 'pointer' }} alt="twitter" />
            <img src={IconInstagram} style={{ marginLeft: '16px', cursor: 'pointer' }} alt="instagram" />
          </div>
        </div>
      </footer>

      {isCartOpen && (
        <>
          <div 
            style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.4)', zIndex: 998 }} 
            onClick={toggleCart} 
          />
          <div id="cart-modal" style={{ display: 'block', position: 'fixed', top: '114px', right: '165px', zIndex: 999, backgroundColor: 'white', padding: '32px', borderRadius: '8px', width: '377px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '32px' }}>
              <h3 style={{ fontSize: '18px', margin: 0 }}>CART ({totalItems})</h3>
              <button onClick={clearCart} style={{ background: 'none', border: 'none', textDecoration: 'underline', cursor: 'pointer', opacity: 0.5 }}>Remove all</button>
            </div>
            <div id="cart-items">
              {cart.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <img src={item.image} width="64" style={{ borderRadius: '8px' }} alt={item.name} />
                    <div>
                      <p style={{ margin: 0, fontWeight: 'bold' }}>{item.name}</p>
                      <p style={{ margin: 0, opacity: 0.5 }}>$ {item.price.toLocaleString()}</p>
                    </div>
                  </div>
                  <div style={{ opacity: 0.5, fontWeight: 'bold' }}>x{item.quantity}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '32px' }}>
              <p style={{ opacity: 0.5, margin: 0 }}>TOTAL</p>
              <p style={{ fontWeight: 'bold', margin: 0 }}>$ {totalAmount.toLocaleString()}</p>
            </div>
            <button className="btn-orange" style={{ width: '100%', marginTop: '24px' }} onClick={() => navigate('/checkout')}>Checkout</button>
          </div>
        </>
      )}
    </>
  );
};

export default ProductYX1;