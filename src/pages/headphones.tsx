import { useNavigate } from "react-router-dom";
import productsData from "../data.json";
import BestGearImg from "../../public/assets/shared/desktop/image-best-gear.jpg";

const Headphones = () => {
  const navigate = useNavigate();
  const headphones = productsData
    .filter((p) => p.category === "headphones")
    .reverse();

  return (
    <main>
      <header className="category-header">
        <h1>HEADPHONES</h1>
      </header>

      <section
        className="category-products-container"
        style={{ padding: "160px 165px" }}
      >
        {headphones.map((product, index) => (
          <div
            key={product.id}
            className="category-product-card"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "125px",
              alignItems: "center",
              marginBottom: "160px",
              direction: index % 2 !== 0 ? "rtl" : "ltr",
            }}
          >
            <img
              src={product.categoryImage.desktop}
              alt={product.name}
              style={{ width: "100%", borderRadius: "8px" }}
            />
            <div style={{ direction: "ltr" }}>
              {product.new && (
                <p
                  style={{
                    color: "#D87D4A",
                    letterSpacing: "10px",
                    marginBottom: "16px",
                  }}
                >
                  NEW PRODUCT
                </p>
              )}
              <h2 style={{ fontSize: "40px", marginBottom: "32px" }}>
                {product.name.toUpperCase()}
              </h2>
              <p style={{ opacity: 0.5, marginBottom: "40px" }}>
                {product.description}
              </p>
              <button
                className="btn-orange"
                onClick={() => navigate(`/product/${product.slug}`)}
              >
                SEE PRODUCT
              </button>
            </div>
          </div>
        ))}
      </section>

      <section
        className="best-gear"
        style={{
          display: "flex",
          padding: "0 165px 160px",
          gap: "125px",
          alignItems: "center",
        }}
      >
        <div>
          <h2 style={{ fontSize: "40px" }}>
            BRINGING YOU THE <span style={{ color: "#D87D4A" }}>BEST</span>{" "}
            AUDIO GEAR
          </h2>
          <p style={{ opacity: 0.5, marginTop: "32px" }}>
            Located at the heart of New York City, Audiophile is the premier
            store for high end audio.
          </p>
        </div>
        <img
          src={BestGearImg}
          style={{ borderRadius: "8px", width: "540px" }}
          alt="Best Gear"
        />
      </section>
    </main>
  );
};

export default Headphones;
