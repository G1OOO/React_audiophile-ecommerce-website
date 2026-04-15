import { useParams, useNavigate, useOutletContext } from "react-router-dom";
import productsData from "../data.json";

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

const ProductDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [, setCart] =
    useOutletContext<
      [CartItem[], React.Dispatch<React.SetStateAction<CartItem[]>>]
    >();

  const product = productsData.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div style={{ padding: "100px", textAlign: "center" }}>
        Product Not Found
      </div>
    );
  }

  const addToCart = () => {
    setCart((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image.desktop,
          quantity: 1,
        },
      ];
    });
  };

  return (
    <main style={{ padding: "80px 165px" }}>
      <button
        onClick={() => navigate(-1)}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          opacity: 0.5,
          marginBottom: "56px",
          fontSize: "15px",
        }}
      >
        Go Back
      </button>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "125px",
          alignItems: "center",
          marginBottom: "160px",
        }}
      >
        <img
          src={product.image.desktop}
          alt={product.name}
          style={{ width: "100%", borderRadius: "8px" }}
        />
        <div>
          {product.new && (
            <p
              style={{
                color: "#D87D4A",
                letterSpacing: "10px",
                marginBottom: "16px",
                fontSize: "14px",
              }}
            >
              NEW PRODUCT
            </p>
          )}
          <h1 style={{ fontSize: "40px", marginBottom: "32px" }}>
            {product.name.toUpperCase()}
          </h1>
          <p style={{ opacity: 0.5, marginBottom: "32px" }}>
            {product.description}
          </p>
          <p
            style={{
              fontWeight: "bold",
              fontSize: "18px",
              marginBottom: "47px",
            }}
          >
            $ {product.price.toLocaleString()}
          </p>
          <button className="btn-orange" onClick={addToCart}>
            ADD TO CART
          </button>
        </div>
      </section>

      <section style={{ display: "flex", gap: "125px", marginBottom: "160px" }}>
        <div style={{ flex: 2 }}>
          <h2 style={{ marginBottom: "32px" }}>FEATURES</h2>
          <p style={{ opacity: 0.5, whiteSpace: "pre-line" }}>
            {product.features}
          </p>
        </div>
        <div style={{ flex: 1 }}>
          <h2 style={{ marginBottom: "32px" }}>IN THE BOX</h2>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {product.includes.map((item, idx) => (
              <li
                key={idx}
                style={{ marginBottom: "8px", display: "flex", gap: "24px" }}
              >
                <span style={{ color: "#D87D4A", fontWeight: "bold" }}>
                  {item.quantity}x
                </span>
                <p style={{ opacity: 0.5 }}>{item.item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="product-gallery">
        <img
          src={product.gallery.first.desktop}
          className="gallery-1"
          alt="gallery 1"
        />
        <img
          src={product.gallery.second.desktop}
          className="gallery-2"
          alt="gallery 2"
        />
        <img
          src={product.gallery.third.desktop}
          className="gallery-3"
          alt="gallery 3"
        />
      </section>

      <section style={{ textAlign: "center" }}>
        <h2 style={{ marginBottom: "64px" }}>YOU MAY ALSO LIKE</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "30px",
          }}
        >
          {product.others.map((other, idx) => (
            <div key={idx}>
              <img
                src={other.image.desktop}
                style={{
                  width: "100%",
                  borderRadius: "8px",
                  marginBottom: "40px",
                }}
                alt={other.name}
              />
              <h3 style={{ fontSize: "24px", marginBottom: "32px" }}>
                {other.name}
              </h3>
              <button
                className="btn-orange"
                onClick={() => navigate(`/product/${other.slug}`)}
              >
                SEE PRODUCT
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default ProductDetail;
