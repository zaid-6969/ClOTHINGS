import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Testimonial data (could move to separate file later maybe?)
const testimonials = [
  {
    name: "Sophia Carter",
    text: "The clothing quality is outstanding! The fabric feels premium and the fit is perfect. Definitely my go-to store now.",
    location: "New York, USA",
    image: "https://i.pravatar.cc/100?img=1"
  },
  {
    name: "Aarav Patel",
    text: "Amazing customer service! They helped me choose the right size and style. Super fast delivery too.",
    location: "Mumbai, India",
    image: "https://i.pravatar.cc/100?img=2"
  },
  {
    name: "Emily Johnson",
    text: "I love how trendy and unique the designs are. I always get compliments when I wear their clothes!",
    location: "London, UK",
    image: "https://i.pravatar.cc/100?img=3"
  },
  {
    name: "Noah Williams",
    text: "Great pricing for such high-quality clothing. I’m definitely coming back for more.",
    location: "Sydney, Australia",
    image: "https://i.pravatar.cc/100?img=4"
  },
  {
    name: "Zara Khan",
    text: "The colors and patterns are gorgeous! I’ve already recommended this store to my friends.",
    location: "Dubai, UAE",
    image: "https://i.pravatar.cc/100?img=5"
  },
  {
    name: "Liam Brown",
    text: "They nailed both comfort and style. My wardrobe just got a major upgrade!",
    location: "Toronto, Canada",
    image: "https://i.pravatar.cc/100?img=6"
  }
];

const Testimonials = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 2500, // a bit faster
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: "linear",
    pauseOnHover: false,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 }
      }
    ]
  };

  // quick check - delete later
  console.log("Testimonials loaded:", testimonials.length);

  return (
    <section style={{ padding: "45px 0", background: "#f9f9f9" }}>
      <h2 style={{ textAlign: "center", marginBottom: 25, fontSize: "2rem", fontWeight: 600 }}>
        What Our Clients Say
      </h2>

      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <Slider {...settings}>
          {testimonials.map((t, i) => (
            <div key={i} style={{ padding: "0 12px" }}>
              <div
                style={{
                  background: "#fff",
                  borderRadius: 10,
                  padding: "20px",
                  margin: "10px", // kinda redundant with padding, but meh
                  boxShadow: "0 3px 12px rgba(0,0,0,0.12)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center"
                }}
              >
                <p style={{ fontStyle: "italic", marginBottom: "12px", color: "#555" }}>
                  "{t.text}"
                </p>
                <h4 style={{ margin: "5px 0" }}>{t.name}</h4>
                <small style={{ color: "#777" }}>{t.location}</small>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Testimonials;
