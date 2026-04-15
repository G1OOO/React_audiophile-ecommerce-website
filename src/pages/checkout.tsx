import { useOutletContext, useNavigate } from "react-router-dom";

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

const Checkout = () => {
  const [cart] = useOutletContext<[CartItem[]]>();
  const navigate = useNavigate();

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const shipping = 50;
  const vat = Math.round(totalPrice * 0.2);
  const grandTotal = totalPrice + shipping;

  return (
    <main style={{ backgroundColor: "#F1F1F1", padding: "80px 165px" }}>
      <button
        onClick={() => navigate(-1)}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          opacity: 0.5,
          marginBottom: "38px",
          fontSize: "15px",
        }}
      >
        Go Back
      </button>

      <div
        className="checkout-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "30px",
          alignItems: "start",
        }}
      >
        {/* Left Side: Checkout Form */}
        <div
          className="form-container"
          style={{
            backgroundColor: "#fff",
            padding: "48px",
            borderRadius: "8px",
          }}
        >
          <h1
            style={{
              fontSize: "32px",
              marginBottom: "40px",
              letterSpacing: "1.1px",
            }}
          >
            CHECKOUT
          </h1>

          {/* Billing Details */}
          <h3
            style={{
              color: "#D87D4A",
              fontSize: "13px",
              marginBottom: "16px",
              letterSpacing: "1px",
            }}
          >
            BILLING DETAILS
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "24px",
              marginBottom: "53px",
            }}
          >
            <div className="input-group">
              <label
                style={{
                  display: "block",
                  fontWeight: "bold",
                  fontSize: "12px",
                  marginBottom: "9px",
                }}
              >
                Name
              </label>
              <input type="text" placeholder="Alex Ward" style={inputStyle} />
            </div>
            <div className="input-group">
              <label
                style={{
                  display: "block",
                  fontWeight: "bold",
                  fontSize: "12px",
                  marginBottom: "9px",
                }}
              >
                Email Address
              </label>
              <input
                type="email"
                placeholder="alex@mail.com"
                style={inputStyle}
              />
            </div>
            <div className="input-group">
              <label
                style={{
                  display: "block",
                  fontWeight: "bold",
                  fontSize: "12px",
                  marginBottom: "9px",
                }}
              >
                Phone Number
              </label>
              <input
                type="text"
                placeholder="+1 202-555-0136"
                style={inputStyle}
              />
            </div>
          </div>

          {/* Shipping Info */}
          <h3
            style={{
              color: "#D87D4A",
              fontSize: "13px",
              marginBottom: "16px",
              letterSpacing: "1px",
            }}
          >
            SHIPPING INFO
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "24px",
              marginBottom: "61px",
            }}
          >
            <div style={{ gridColumn: "span 2" }}>
              <label
                style={{
                  display: "block",
                  fontWeight: "bold",
                  fontSize: "12px",
                  marginBottom: "9px",
                }}
              >
                Your Address
              </label>
              <input
                type="text"
                placeholder="1137 Williams Avenue"
                style={inputStyle}
              />
            </div>
            <div>
              <label
                style={{
                  display: "block",
                  fontWeight: "bold",
                  fontSize: "12px",
                  marginBottom: "9px",
                }}
              >
                ZIP Code
              </label>
              <input type="text" placeholder="10001" style={inputStyle} />
            </div>
            <div>
              <label
                style={{
                  display: "block",
                  fontWeight: "bold",
                  fontSize: "12px",
                  marginBottom: "9px",
                }}
              >
                City
              </label>
              <input type="text" placeholder="New York" style={inputStyle} />
            </div>
            <div>
              <label
                style={{
                  display: "block",
                  fontWeight: "bold",
                  fontSize: "12px",
                  marginBottom: "9px",
                }}
              >
                Country
              </label>
              <input
                type="text"
                placeholder="United States"
                style={inputStyle}
              />
            </div>
          </div>

          {/* Payment Details */}
          <h3
            style={{
              color: "#D87D4A",
              fontSize: "13px",
              marginBottom: "16px",
              letterSpacing: "1px",
            }}
          >
            PAYMENT DETAILS
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "24px",
            }}
          >
            <p style={{ fontWeight: "bold", fontSize: "12px" }}>
              Payment Method
            </p>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            >
              <label style={radioContainerStyle}>
                <input
                  type="radio"
                  name="payment"
                  style={radioStyle}
                  defaultChecked
                />
                e-Money
              </label>
              <label style={radioContainerStyle}>
                <input type="radio" name="payment" style={radioStyle} />
                Cash on Delivery
              </label>
            </div>
          </div>
        </div>

        {/* Right Side: Summary */}
        <div
          className="summary-container"
          style={{
            backgroundColor: "#fff",
            padding: "32px",
            borderRadius: "8px",
          }}
        >
          <h3
            style={{
              fontSize: "18px",
              marginBottom: "31px",
              letterSpacing: "1.3px",
            }}
          >
            SUMMARY
          </h3>
          <div style={{ marginBottom: "32px" }}>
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
                <p style={{ opacity: 0.5, fontWeight: "bold" }}>
                  x{item.quantity}
                </p>
              </div>
            ))}
          </div>

          <div style={summaryRowStyle}>
            <p style={{ opacity: 0.5 }}>TOTAL</p>
            <p style={{ fontWeight: "bold", fontSize: "18px" }}>
              $ {totalPrice.toLocaleString()}
            </p>
          </div>
          <div style={summaryRowStyle}>
            <p style={{ opacity: 0.5 }}>SHIPPING</p>
            <p style={{ fontWeight: "bold", fontSize: "18px" }}>$ {shipping}</p>
          </div>
          <div style={summaryRowStyle}>
            <p style={{ opacity: 0.5 }}>VAT (INCLUDED)</p>
            <p style={{ fontWeight: "bold", fontSize: "18px" }}>
              $ {vat.toLocaleString()}
            </p>
          </div>
          <div
            style={{ ...summaryRowStyle, marginTop: "24px", marginBottom: "0" }}
          >
            <p style={{ opacity: 0.5 }}>GRAND TOTAL</p>
            <p
              style={{ fontWeight: "bold", fontSize: "18px", color: "#D87D4A" }}
            >
              $ {grandTotal.toLocaleString()}
            </p>
          </div>

          <button
            className="btn-orange"
            style={{ width: "100%", marginTop: "32px" }}
          >
            CONTINUE & PAY
          </button>
        </div>
      </div>
    </main>
  );
};

/* Internal Styles for cleaner code */
const inputStyle = {
  width: "100%",
  padding: "18px 24px",
  borderRadius: "8px",
  border: "1px solid #cfcfcf",
  fontFamily: "Manrope, sans-serif",
  fontWeight: "bold",
  fontSize: "14px",
  outline: "none",
};

const radioContainerStyle = {
  display: "flex",
  alignItems: "center",
  padding: "18px 24px",
  border: "1px solid #cfcfcf",
  borderRadius: "8px",
  fontWeight: "bold",
  fontSize: "14px",
  cursor: "pointer",
};

const radioStyle = {
  marginRight: "16px",
  accentColor: "#D87D4A",
};

const summaryRowStyle = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "8px",
  fontSize: "15px",
};

export default Checkout;
