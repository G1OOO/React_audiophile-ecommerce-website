import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../index.css"

import Logo from "../assets/shared/desktop/logo.svg";
import CartIcon from "../assets/shared/desktop/icon-cart.svg";
import MarkIIMainImg from "../assets/product-xx99-mark-two-headphones/desktop/image-product.jpg";
import MarkIICartThumb from "../assets/cart/image-xx99-mark-two-headphones.jpg";
import GalleryOne from "../assets/product-xx99-mark-two-headphones/desktop/image-gallery-1.jpg";
import GalleryTwo from "../assets/product-xx99-mark-two-headphones/desktop/image-gallery-2.jpg";
import GalleryThree from "../assets/product-xx99-mark-two-headphones/desktop/image-gallery-3.jpg";
import RelatedMarkI from "../assets/shared/desktop/image-xx99-mark-one-headphones.jpg";
import RelatedXX59 from "../assets/shared/desktop/image-xx59-headphones.jpg";
import RelatedZX9 from "../assets/shared/desktop/image-zx9-speaker.jpg";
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

const XX99MarkIIDetail: React.FC = () => {
  const navigate = useNavigate();

  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem("audiophile-cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("audiophile-cart", JSON.stringify(cart));
  }, [cart]);

  const toggleCart = () => setIsCartOpen(!isCartOpen);

  const addToCart = (
    id: string,
    name: string,
    price: number,
    image: string,
  ) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prevCart, { id, name, price, image, quantity: 1 }];
    });
  };

  const clearCart = () => setCart([]);

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <header>
        <img src={Logo} alt="logo" />
        <nav className="nav-links">
          <a onClick={() => navigate("/")} className="nav-btn">
            Home
          </a>
          <a onClick={() => navigate("/headphones")} className="nav-btn">
            Headphones
          </a>
          <a onClick={() => navigate("/speakers")} className="nav-btn">
            Speakers
          </a>
          <a onClick={() => navigate("/earphones")} className="nav-btn">
            Earphones
          </a>
        </nav>
        <div
          className="cart-icon"
          onClick={toggleCart}
          style={{ position: "relative", cursor: "pointer" }}
        >
          <img src={CartIcon} alt="cart" />
          {totalItems > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-10px",
                right: "-10px",
                backgroundColor: "#D87D4A",
                color: "white",
                borderRadius: "50%",
                padding: "2px 6px",
                fontSize: "12px",
              }}
            >
              {totalItems}
            </span>
          )}
        </div>
      </header>

      <main style={{ padding: "80px 165px" }}>
        <button
          onClick={() => navigate("/headphones")}
          style={{
            background: "none",
            border: "none",
            color: "black",
            opacity: 0.5,
            display: "block",
            marginBottom: "56px",
            cursor: "pointer",
            fontSize: "15px",
          }}
        >
          Go Back
        </button>

        <section
          className="product-main-grid"
          style={{ padding: 0, marginBottom: "160px" }}
        >
          <img
            src={MarkIIMainImg}
            className="product-image"
            alt="XX99 Mark II"
          />
          <div>
            <span className="new-product-label">NEW PRODUCT</span>
            <h1>XX99 MARK II HEADPHONES</h1>
            <p style={{ opacity: 0.5, margin: "32px 0" }}>
              The new XX99 Mark II headphones is the pinnacle of pristine audio.
              It redefines your premium headphone experience by reproducing the
              balanced depth and precision of studio-quality sound.
            </p>
            <p
              style={{
                fontWeight: "bold",
                fontSize: "18px",
                marginBottom: "47px",
              }}
            >
              $ 2,999
            </p>
            <button
              className="btn-orange"
              onClick={() =>
                addToCart(
                  "xx99-mark-two",
                  "XX99 Mark II",
                  2999,
                  MarkIICartThumb,
                )
              }
            >
              ADD TO CART
            </button>
          </div>
        </section>

        <section
          className="product-features-section"
          style={{ padding: 0, marginBottom: "160px" }}
        >
          <div className="features-content">
            <h2 style={{ marginBottom: "32px" }}>FEATURES</h2>
            <p>
              Featuring a genuine leather head strap and premium earcups, these
              headphones deliver superior comfort for those who like to enjoy
              uninterrupted listening. It leverages a 40mm driver unit with a
              high-power neodymium magnet system that reproduces a wide dynamic
              range and high-resolution sound.
              <br />
              <br />
              The Mark II also includes a new redesigned cable for improved
              durability and reduced microphonics. The open-back design results
              in a spacious and natural soundstage, making these headphones the
              ultimate choice for critical listening and professional audio
              production.
            </p>
          </div>
          <div className="in-the-box">
            <h2 style={{ marginBottom: "32px" }}>IN THE BOX</h2>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ display: "flex", gap: "24px", marginBottom: "8px" }}>
                <span style={{ color: "#D87D4A", fontWeight: "bold" }}>1x</span>{" "}
                <p style={{ margin: 0, opacity: 0.5 }}>Headphone Unit</p>
              </li>
              <li style={{ display: "flex", gap: "24px", marginBottom: "8px" }}>
                <span style={{ color: "#D87D4A", fontWeight: "bold" }}>2x</span>{" "}
                <p style={{ margin: 0, opacity: 0.5 }}>
                  Replacement Ear Cushions
                </p>
              </li>
              <li style={{ display: "flex", gap: "24px", marginBottom: "8px" }}>
                <span style={{ color: "#D87D4A", fontWeight: "bold" }}>1x</span>{" "}
                <p style={{ margin: 0, opacity: 0.5 }}>User Manual</p>
              </li>
              <li style={{ display: "flex", gap: "24px", marginBottom: "8px" }}>
                <span style={{ color: "#D87D4A", fontWeight: "bold" }}>1x</span>{" "}
                <p style={{ margin: 0, opacity: 0.5 }}>3.5mm 5m Audio Cable</p>
              </li>
              <li style={{ display: "flex", gap: "24px", marginBottom: "8px" }}>
                <span style={{ color: "#D87D4A", fontWeight: "bold" }}>1x</span>{" "}
                <p style={{ margin: 0, opacity: 0.5 }}>Travel Bag</p>
              </li>
            </ul>
          </div>
        </section>

        <section className="product-gallery">
          <img src={GalleryOne} className="gallery-1" alt="Gallery 1" />
          <img src={GalleryTwo} className="gallery-2" alt="Gallery 2" />
          <img src={GalleryThree} className="gallery-3" alt="Gallery 3" />
        </section>

        <section
          className="related-products"
          style={{ marginBottom: "160px", textAlign: "center" }}
        >
          <h2 style={{ marginBottom: "64px" }}>YOU MAY ALSO LIKE</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "30px",
            }}
          >
            <div>
              <img
                src={RelatedMarkI}
                style={{
                  width: "100%",
                  borderRadius: "8px",
                  marginBottom: "40px",
                }}
                alt="XX99 Mark I"
              />
              <h3 style={{ fontSize: "24px", marginBottom: "32px" }}>
                XX99 MARK I
              </h3>
              <button
                className="btn-orange"
                onClick={() => navigate("/product-xx99-mark-one-headphones")}
              >
                SEE PRODUCT
              </button>
            </div>
            <div>
              <img
                src={RelatedXX59}
                style={{
                  width: "100%",
                  borderRadius: "8px",
                  marginBottom: "40px",
                }}
                alt="XX59"
              />
              <h3 style={{ fontSize: "24px", marginBottom: "32px" }}>XX59</h3>
              <button
                className="btn-orange"
                onClick={() => navigate("/product-xx59-headphones")}
              >
                SEE PRODUCT
              </button>
            </div>
            <div>
              <img
                src={RelatedZX9}
                style={{
                  width: "100%",
                  borderRadius: "8px",
                  marginBottom: "40px",
                }}
                alt="ZX9 Speaker"
              />
              <h3 style={{ fontSize: "24px", marginBottom: "32px" }}>
                ZX9 SPEAKER
              </h3>
              <button
                className="btn-orange"
                onClick={() => navigate("/product-zx9-speaker")}
              >
                SEE PRODUCT
              </button>
            </div>
          </div>
        </section>
      </main>

      <section className="category-cards-container" style={{ paddingTop: 0 }}>
        <div className="category-card">
          <img src={CategoryHeadphones} alt="Headphones" />
          <h3>HEADPHONES</h3>
          <button onClick={() => navigate("/headphones")} className="shop-link">
            SHOP {">"}
          </button>
        </div>
        <div className="category-card">
          <img src={CategorySpeakers} alt="Speakers" />
          <h3>SPEAKERS</h3>
          <button onClick={() => navigate("/speakers")} className="shop-link">
            SHOP {">"}
          </button>
        </div>
        <div className="category-card">
          <img src={CategoryEarphones} alt="Earphones" />
          <h3>EARPHONES</h3>
          <button onClick={() => navigate("/earphones")} className="shop-link">
            SHOP {">"}
          </button>
        </div>
      </section>

      <footer>
        <div className="footer-top">
          <img src={Logo} alt="logo" />
          <nav className="nav-links" style={{ margin: 0 }}>
            <button onClick={() => navigate("/")} className="nav-btn">
              Home
            </button>
            <button onClick={() => navigate("/headphones")} className="nav-btn">
              Headphones
            </button>
            <button onClick={() => navigate("/speakers")} className="nav-btn">
              Speakers
            </button>
            <button onClick={() => navigate("/earphones")} className="nav-btn">
              Earphones
            </button>
          </nav>
        </div>
        <p className="footer-desc">
          Audiophile is an all in one stop to fulfill your audio needs. We're a
          small team of music lovers and sound specialists who are devoted to
          helping you get the most out of personal audio.
        </p>
        <div className="footer-bottom">
          <p style={{ opacity: 0.5 }}>Copyright 2021. All Rights Reserved</p>
          <div className="social-links">
            <img
              src={IconFacebook}
              style={{ marginLeft: "16px", cursor: "pointer" }}
              alt="Facebook"
            />
            <img
              src={IconTwitter}
              style={{ marginLeft: "16px", cursor: "pointer" }}
              alt="Twitter"
            />
            <img
              src={IconInstagram}
              style={{ marginLeft: "16px", cursor: "pointer" }}
              alt="Instagram"
            />
          </div>
        </div>
      </footer>

      {isCartOpen && (
        <>
          <div
            onClick={toggleCart}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "rgba(0,0,0,0.5)",
              zIndex: 998,
            }}
          />
          <div
            id="cart-modal"
            style={{
              display: "block",
              position: "fixed",
              top: "114px",
              right: "165px",
              backgroundColor: "white",
              padding: "32px",
              borderRadius: "8px",
              width: "377px",
              zIndex: 999,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "32px",
              }}
            >
              <h3 style={{ margin: 0 }}>CART ({totalItems})</h3>
              <button
                onClick={clearCart}
                style={{
                  background: "none",
                  border: "none",
                  textDecoration: "underline",
                  cursor: "pointer",
                  opacity: 0.5,
                }}
              >
                Remove all
              </button>
            </div>

            <div
              className="cart-items-container"
              style={{ maxHeight: "240px", overflowY: "auto" }}
            >
              {cart.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "24px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                    }}
                  >
                    <img
                      src={item.image}
                      width="64"
                      style={{ borderRadius: "8px" }}
                      alt={item.name}
                    />
                    <div>
                      <p style={{ margin: 0, fontWeight: "bold" }}>
                        {item.name}
                      </p>
                      <p style={{ margin: 0, opacity: 0.5 }}>
                        $ {item.price.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div style={{ opacity: 0.5, fontWeight: "bold" }}>
                    x{item.quantity}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "32px",
              }}
            >
              <p style={{ opacity: 0.5, margin: 0 }}>TOTAL</p>
              <p style={{ fontWeight: "bold", margin: 0 }}>
                $ {totalAmount.toLocaleString()}
              </p>
            </div>
            <button
              className="btn-orange"
              style={{ width: "100%", marginTop: "24px" }}
              onClick={() => navigate("/checkout")}
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </>
  );
};

export default XX99MarkIIDetail;
