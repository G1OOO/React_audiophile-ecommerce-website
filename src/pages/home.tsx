import React from "react";
import { useNavigate } from "react-router-dom";
import "../index.css";

import ZX9SpeakerImg from "../../public/assets/home/desktop/image-speaker-zx9.png";
import BestGearImg from "../../public/assets/shared/desktop/image-best-gear.jpg";
import CategoryHeadphones from "../../public/assets/shared/desktop/image-category-thumbnail-headphones.png";
import CategorySpeakers from "../../public/assets/shared/desktop/image-category-thumbnail-speakers.png";
import CategoryEarphones from "../../public/assets/shared/desktop/image-category-thumbnail-earphones.png";

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="new-product-label">NEW PRODUCT</span>
          <h1>XX99 MARK II HEADPHONES</h1>
          <p style={{ margin: "24px 0 40px", opacity: 0.75 }}>
            Experience natural, lifelike audio and exceptional build quality
            made for the passionate music listener.
          </p>
          <button
            className="btn-orange"
            onClick={() => navigate("/product/xx99-mark-two-headphones")}
          >
            See Product
          </button>
        </div>
      </section>

      <section className="category-cards-container">
        <div className="category-card">
          <img src={CategoryHeadphones} alt="Headphones" />
          <h3>HEADPHONES</h3>
          <button onClick={() => navigate("/headphones")}>SHOP &gt;</button>
        </div>
        <div className="category-card">
          <img src={CategorySpeakers} alt="Speakers" />
          <h3>SPEAKERS</h3>
          <button onClick={() => navigate("/speakers")}>SHOP &gt;</button>
        </div>
        <div className="category-card">
          <img src={CategoryEarphones} alt="Earphones" />
          <h3>EARPHONES</h3>
          <button onClick={() => navigate("/earphones")}>SHOP &gt;</button>
        </div>
      </section>

      <section className="zx9-section">
        <img src={ZX9SpeakerImg} alt="ZX9 Speaker" />
        <div style={{ marginLeft: "130px", color: "white" }}>
          <h1 style={{ fontSize: "56px", marginBottom: "24px" }}>
            ZX9 SPEAKER
          </h1>
          <p style={{ width: "350px", opacity: 0.75, marginBottom: "40px" }}>
            Upgrade to premium speakers that are built to deliver truly
            remarkable sound.
          </p>
          <button
            className="btn-black"
            onClick={() => navigate("/product/zx9-speaker")}
          >
            See Product
          </button>
        </div>
      </section>

      <section className="zx7-section">
        <h2>ZX7 SPEAKER</h2>
        <button
          className="btn-outline"
          onClick={() => navigate("/product/zx7-speaker")}
        >
          See Product
        </button>
      </section>

      <section className="yx1-section">
        <div className="yx1-image"></div>
        <div className="yx1-content">
          <h2>YX1 EARPHONES</h2>
          <button
            className="btn-outline"
            onClick={() => navigate("/product/yx1-earphones")}
          >
            See Product
          </button>
        </div>
      </section>

      <section
        className="best-gear"
        style={{
          display: "flex",
          padding: "120px 165px",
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

export default Home;
