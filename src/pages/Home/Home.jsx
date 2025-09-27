import React from "react";
import Slider from "react-slick"; // using slick carousel here
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

// maybe should lazy load these if they get too heavy 🤷
import image1 from "../../assets/img/crasoul/craousel1.jpeg";
import image2 from "../../assets/img/crasoul/craousel2.jpeg";
import image3 from "../../assets/img/crasoul/craousel3.jpeg";

import AboutSection from "../../components/AboutSection/AboutSection";

// --- Home Page ---
const Home = () => {
  // carousel setup (values might need tweaking once I see it live)
  const sliderOpts = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 600, // feels smoother at 600ms than 500
    autoplaySpeed: 2400, // small tweak, maybe change again later
    slidesToShow: 1,
    slidesToScroll: 1,
    // FYI: I used to add repeat:true but it doesn't exist lol
  };

  // image list (keeping ids as strings just in case)
  const carouselPics = [
    { id: "1", src: image1, alt: "Fashion shot 1" },
    { id: "2", src: image2, alt: "Fashion shot 2" },
    { id: "3", src: image3, alt: "Fashion shot 3" },
  ];

  // inline styles (should probably extract later)
  const headingStyle = {
    textAlign: "center",
    fontSize: "2rem",
    color: "navy",
    marginBottom: "20px",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "20px",
    maxWidth: "1200px",
    margin: "0 auto",
  };

  const card = {
    backgroundColor: "white",
    padding: "28px", // not exactly 30px, just eyeballed
    textAlign: "center",
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.1)", // softer shadow
    transition: "all 0.25s ease-in-out",
  };

  const iconStyle = {
    fontSize: "38px",
    color: "#0074d9",
    marginBottom: "15px",
  };

  return (
    <div style={{ marginTop: 60, background: "#fff", fontFamily: "Arial, sans-serif", color: "#333" }}>
      {/* --- Hero Carousel --- */}
      <section style={{ height: "500px", maxWidth: "1200px", margin: "0 auto", padding: "20px 0" }}>
        <Slider {...sliderOpts}>
          {carouselPics.map(pic => (
            <div key={pic.id}>
              <img
                src={pic.src}
                alt={pic.alt}
                style={{
                  width: "100%",
                  height: "500px",
                  objectFit: "cover",
                  borderRadius: "12px",
                }}
              />
            </div>
          ))}
        </Slider>
      </section>

      {/* --- About Section --- */}
      <AboutSection />

      {/* --- Services --- */}
      <section style={{ padding: "60px 20px", background: "#eef5ff" }}>
        <h2 style={headingStyle}>What We Offer</h2>
        <div style={gridStyle}>
          <div style={card}>
            <i className="fas fa-tshirt" style={iconStyle}></i>
            <h3>Trendy Styles</h3>
            <p>Stay ahead with our modern and fashionable clothing.</p>
          </div>
          <div style={card}>
            <i className="fas fa-shipping-fast" style={iconStyle}></i>
            <h3>Fast Delivery</h3>
            <p>Get your favorite outfits delivered quickly to your door.</p>
          </div>
          <div style={card}>
            <i className="fas fa-star" style={iconStyle}></i>
            <h3>Quality Fabrics</h3>
            <p>We use premium fabrics to ensure comfort and style.</p>
          </div>
        </div>
      </section>

      {/* --- Special Offers --- */}
      <section style={{ padding: "60px 20px" }}>
        <h2 style={headingStyle}>Special Offers</h2>
        <div style={gridStyle}>
          {["Shirts 30% Off", "Buy 1 Get 1 Free", "Flat 50% on Jeans"].map((offer, idx) => (
            <div key={idx} style={{ ...card, border: "1px solid #cce0ff" }}>
              <i className="fas fa-tags" style={{ ...iconStyle, color: "navy" }}></i>
              <h3>{offer}</h3>
              <p>Grab it before it’s gone!</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
