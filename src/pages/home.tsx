import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import "../index.css"

import Logo from "../assets/shared/desktop/logo.svg";
import CartIcon from "../assets/shared/desktop/icon-cart.svg";
import ZX9SpeakerImg from "../assets/home/desktop/image-speaker-zx9.png";
import BestGearImg from "../assets/shared/desktop/image-best-gear.jpg";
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

const Home: React.FC = () => {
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

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="new-product-label">NEW PRODUCT</span>
            <h1>XX99 MARK II HEADPHONES</h1>
            <p style={{ margin: '24px 0 40px', opacity: 0.75 }}>Experience natural, lifelike audio and exceptional build quality made for the passionate music listener.</p>
            <button className="btn-orange" onClick={() => navigate('/product-xx99-mark-two-headphones')}>See Product</button>
          </div>
        </section>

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

        <section className="zx9-section">
          <img src={ZX9SpeakerImg} alt="ZX9 Speaker" />
          <div style={{ marginLeft: '130px', color: 'white' }}>
            <h1 style={{ fontSize: '56px', marginBottom: '24px' }}>ZX9 SPEAKER</h1>
            <p style={{ width: '350px', opacity: 0.75, marginBottom: '40px' }}>Upgrade to premium speakers that are built to deliver truly remarkable sound.</p>
            <button className="btn-black" onClick={() => navigate('/product-zx9-speaker')}>See Product</button>
          </div>
        </section>

        <section className="zx7-section">
          <h2 style={{ marginBottom: '32px' }}>ZX7 SPEAKER</h2>
          <button className="btn-outline" onClick={() => navigate('/product-zx7-speaker')}>See Product</button>
        </section>

        <section className="yx1-section">
          <div className="yx1-image"></div>
          <div className="yx1-content">
            <h2 style={{ marginBottom: '32px' }}>YX1 EARPHONES</h2>
            <button className="btn-outline" onClick={() => navigate('/product-earphones')}>See Product</button>
          </div>
        </section>

        <section className="best-gear" style={{ display: 'flex', padding: '120px 165px', gap: '125px', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '40px', lineHeight: '44px' }}>BRINGING YOU THE <span style={{ color: '#D87D4A' }}>BEST</span> AUDIO GEAR</h2>
            <p style={{ opacity: 0.5, marginTop: '32px' }}>Located at the heart of New York City, Audiophile is the premier store for high end audio.</p>
          </div>
          <img src={BestGearImg} style={{ borderRadius: '8px', width: '540px' }} alt="Best Gear" />
        </section>
      </main>

      <footer>
        <div className="footer-top">
          <img src={Logo} alt="logo" />
          <nav className="nav-links">
            <a href="/" onClick={(e) => handleNavigation(e, "/")}>Home</a>
            <a href="/headphones" onClick={(e) => handleNavigation(e, "/headphones")}>Headphones</a>
            <a href="/speakers" onClick={(e) => handleNavigation(e, "/speakers")}>Speakers</a>
            <a href="/earphones" onClick={(e) => handleNavigation(e, "/earphones")}>Earphones</a>
          </nav>
        </div>
        <p className="footer-desc">Audiophile is an all in one stop to fulfill your audio needs. We're a small team of music lovers and sound specialists who are devoted to helping you get the most out of personal audio. Come and visit our demo facility - we’re open 7 days a week.</p>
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

export default Home;