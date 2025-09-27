import React from 'react'
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import Slider from "react-slick"

// honestly need better pics later 😅
import image1 from '../../assets/img/crasoul/craousel4.jpg'
import image2 from '../../assets/img/crasoul/craousel5.jpg'

const Craousel = () => {

  // slider settings (tweaked these a couple of times)
  const settings = {
    dots: true,            // those lil nav dots
    infinite: true,        // keep looping forever
    speed: 600,            // default was 500, felt too snappy
    slidesToShow: 1,       
    slidesToScroll: 1,
    autoplay: true,        
    autoplaySpeed: 2500,   // slowed this down a bit
  }

  // temporary images array (replace with API data later maybe)
  const slides = [
    {
      img: image1,
      title: "Slide 1",
      description: "Description for Slide 1"
    },
    {
      img: image2,
      title: "Slide 2",
      description: "Description for Slide 2"
    },
    {
      img: image2, // yeah repeating, need more assets 🙃
      title: "Slide 3",
      description: "Description for Slide 3"
    }
  ]

  return (
    <div 
      style={{
        width: "100%", 
        margin: "0 auto", 
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center"
      }}
    >
      <Slider {...settings}>
        {slides.map((slide, idx) => (
          <div key={idx} style={{ textAlign: "center", padding: "20px" }}>
            <img 
              src={slide.img} 
              alt={slide.title || "carousel"} 
              style={{ height: "300px", width: "100%", objectFit: "cover", borderRadius: "8px" }} 
            />
            <h2 style={{ marginTop: "10px" }}>{slide.title}</h2>
            <p style={{ color: "#555" }}>{slide.description}</p>
          </div>
        ))}
      </Slider>
    </div>
  )
}

export default Craousel
