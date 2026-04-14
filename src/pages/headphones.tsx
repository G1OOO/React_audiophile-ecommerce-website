import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import "../index.css"

import Logo from "../assets/shared/desktop/logo.svg";
import CartIcon from "../assets/shared/desktop/icon-cart.svg";
import MarkIIPreview from "../assets/product-xx99-mark-two-headphones/desktop/image-category-page-preview.jpg";
import MarkIPreview from "../assets/product-xx99-mark-one-headphones/desktop/image-category-page-preview.jpg";
import XX59Preview from "../assets/product-xx59-headphones/desktop/image-category-page-preview.jpg";
import CategoryHeadphones from "../assets/shared/desktop/image-category-thumbnail-headphones.png";
import CategorySpeakers from "../assets/shared/desktop/image-category-thumbnail-speakers.png";
import CategoryEarphones from "../assets/shared/desktop/image-category-thumbnail-earphones.png";
import BestGearImg from "../assets/shared/desktop/image-best-gear.jpg";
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

const HeadphonesCategory: React.FC = () => {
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

      <div className="category-header">
        <h1>HEADPHONES</h1>
      </div>

      <main className="product-list">
        <section className="product-preview">
          <img src={MarkIIPreview} alt="XX99 Mark II" />
          <div className="hero-content">
            <span className="new-product-label">NEW PRODUCT</span>
            <h2>XX99 Mark II Headphones</h2>
            <p>The new XX99 Mark II headphones is the pinnacle of pristine audio. It redefines your premium headphone experience by reproducing the balanced depth and precision of studio-quality sound.</p>
            <button className="btn-orange" onClick={() => navigate('/product-xx99-mark-two-headphones')}>See Product</button>
          </div>
        </section>

        <section className="product-preview reverse">
          <img src={MarkIPreview} alt="XX99 Mark I" />
          <div className="hero-content">
            <h2>XX99 Mark I Headphones</h2>
            <p>As the gold standard for headphones, the classic XX99 Mark I offers detailed and polished audio reception for those who demand uncompromising sound quality.</p>
            <button className="btn-orange" onClick={() => navigate('/product-xx99-mark-one-headphones')}>See Product</button>
          </div>
        </section>

        <section className="product-preview">
          <img src={XX59Preview} alt="XX59" />
          <div className="hero-content">
            <h2>XX59 Headphones</h2>
            <p>Enjoy your audio almost anywhere and customize it to your specific tastes with the XX59 headphones. The stylish yet durable versatile wireless headset is a brilliant companion at home or on the move.</p>
            <button className="btn-orange" onClick={() => navigate('/product-xx59-headphones')}>See Product</button>
          </div>
        </section>
      </main>

      <section className="category-cards-container">
        <div className="category-card">
          <img src={CategoryHeadphones} alt="Headphones" />
          <h3>HEADPHONES</h3>
          <a href="/headphones" onClick={(e) => handleNavigation(e, "/headphones")} style={{ color: '#D87D4A', textDecoration: 'none', fontWeight: 700, fontSize: '13px' }}>SHOP &gt;</a>
        </div>
        <div className="category-card">
          <img src={CategorySpeakers} alt="Speakers" />
          <h3>SPEAKERS</h3>
          <a href="/speakers" onClick={(e) => handleNavigation(e, "/speakers")} style={{ color: '#D87D4A', textDecoration: 'none', fontWeight: 700, fontSize: '13px' }}>SHOP &gt;</a>
        </div>
        <div className="category-card">
          <img src={CategoryEarphones} alt="Earphones" />
          <h3>EARPHONES</h3>
          <a href="/earphones" onClick={(e) => handleNavigation(e, "/earphones")} style={{ color: '#D87D4A', textDecoration: 'none', fontWeight: 700, fontSize: '13px' }}>SHOP &gt;</a>
        </div>
      </section>

      <section className="best-gear">
        <div className="best-gear-text">
          <h2>BRINGING YOU THE <span style={{ color: '#D87D4A' }}>BEST</span> AUDIO GEAR</h2>
          <p style={{ opacity: 0.5, marginTop: '32px' }}>Located at the heart of New York City, Audiophile is the premier store for high end headphones, speakers, earphones, and audio accessories. We have a large showroom and luxury demonstration rooms available for you to browse and experience a wide range of our products. Stop by our store to meet some of the fantastic people who make Audiophile the best place to buy your portable audio equipment.</p>
        </div>
        <img src={BestGearImg} alt="Best Gear" />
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
        <p className="footer-desc">Audiophile is an all in one stop to fulfill your audio needs. We're a small team of music lovers and sound specialists who are devoted to helping you get the most out of personal audio. Come and visit our demo room - we’re open 7 days a week.</p>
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

export default HeadphonesCategory;