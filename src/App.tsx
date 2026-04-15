import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Logo from "/assets/shared/desktop/logo.svg";
import CartIcon from "/assets/shared/desktop/icon-cart.svg";

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("audiophile-cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    localStorage.setItem("audiophile-cart", JSON.stringify(cart));
  }, [cart]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const updateQuantity = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = Math.max(0, item.quantity + delta);
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0),
    );
  };

  const removeAll = () => setCart([]);

  return (
    <div className="app-container">
      <header>
        <Link to="/">
          <img src={Logo} alt="logo" />
        </Link>
        <nav className="nav-links">
          <Link to="/">HOME</Link>
          <Link to="/headphones">HEADPHONES</Link>
          <Link to="/speakers">SPEAKERS</Link>
          <Link to="/earphones">EARPHONES</Link>
        </nav>
        <div
          className="cart-icon"
          onClick={() => setIsCartOpen(!isCartOpen)}
          style={{ position: "relative", cursor: "pointer" }}
        >
          <img src={CartIcon} alt="cart" />
          {totalItems > 0 && (
            <span
              className="cart-badge"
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

      {isCartOpen && (
        <>
          <div
            onClick={() => setIsCartOpen(false)}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(0,0,0,0.5)",
              zIndex: 1500,
            }}
          />
          <div
            style={{
              position: "fixed",
              top: "114px",
              right: "165px",
              width: "377px",
              backgroundColor: "white",
              borderRadius: "8px",
              padding: "32px",
              zIndex: 2000,
              color: "black",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "32px",
              }}
            >
              <h3 style={{ fontSize: "18px" }}>CART ({totalItems})</h3>
              <button
                onClick={removeAll}
                style={{
                  background: "none",
                  border: "none",
                  textDecoration: "underline",
                  opacity: 0.5,
                  cursor: "pointer",
                }}
              >
                Remove all
              </button>
            </div>

            <div
              style={{
                maxHeight: "240px",
                overflowY: "auto",
                marginBottom: "32px",
              }}
            >
              {cart.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    marginBottom: "24px",
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: "64px",
                      height: "64px",
                      borderRadius: "8px",
                      marginRight: "16px",
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: "bold", fontSize: "15px" }}>
                      {item.name.split(" ")[0]}
                    </p>
                    <p style={{ opacity: 0.5, fontSize: "14px" }}>
                      $ {item.price.toLocaleString()}
                    </p>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      backgroundColor: "#F1F1F1",
                      padding: "7px 12px",
                    }}
                  >
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      style={{
                        border: "none",
                        cursor: "pointer",
                        opacity: 0.5,
                      }}
                    >
                      -
                    </button>
                    <span
                      style={{
                        margin: "0 12px",
                        fontWeight: "bold",
                        width: "20px",
                        textAlign: "center",
                      }}
                    >
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      style={{
                        border: "none",
                        cursor: "pointer",
                        opacity: 0.5,
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "24px",
              }}
            >
              <p style={{ opacity: 0.5, textTransform: "uppercase" }}>Total</p>
              <p style={{ fontWeight: "bold", fontSize: "18px" }}>
                $ {totalPrice.toLocaleString()}
              </p>
            </div>

            <button
              className="btn-orange"
              style={{ width: "100%" }}
              onClick={() => {
                setIsCartOpen(false);
                navigate("/checkout");
              }}
            >
              CHECKOUT
            </button>
          </div>
        </>
      )}

      <Outlet context={[cart, setCart]} />

      <footer>  
        <div className="footer-top">
          <img src={Logo} alt="logo" />
          <nav className="nav-links">
            <Link to="/">HOME</Link>
            <Link to="/headphones">HEADPHONES</Link>
            <Link to="/speakers">SPEAKERS</Link>
            <Link to="/earphones">EARPHONES</Link>
          </nav>
        </div>
        <p className="footer-desc">
          Audiophile is an all in one stop to fulfill your audio needs. We're a
          small team of music lovers and sound specialists who are devoted to
          helping you get the most out of personal audio.
        </p>
        <div className="footer-bottom">
          <p style={{ opacity: 0.5 }}>Copyright 2021. All Rights Reserved</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
