import React from 'react'
import image from '../../assets/img/others/about.jpeg'

const AboutSection = () => {
  return (
    <div 
      style={{ 
        minHeight: '85vh',
        width: '100%',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        flexWrap: "wrap",
        background: "#fff" // maybe temporary 🤷‍♂️
      }}
    >
      {/* text side */}
      <div 
        style={{ 
          width: "450px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          gap: "1rem",
          padding: "20px",
          backgroundColor: "#f9f9f9",
          fontWeight: "bold"
        }}
      >
        <h1>Hey there 👋</h1>
        <p 
          style={{
            wordSpacing: '6px',
            lineHeight: '1.6',
            color: '#00000099',
            maxWidth: "600px",
            margin: 0
          }}
        >
          At Our Clothing Website, we believe clothing is more than just fabric – it’s a statement, a reflection of who you are, and a way to express your personality to the world. Every piece in our collection is thoughtfully designed to blend timeless style with modern comfort.
          <br /><br />
          From selecting the finest fabrics to ensuring perfect stitching, we focus on quality at every step. Our designers stay ahead of trends while honoring classic elegance, creating outfits that make you feel confident and effortlessly stylish.
        </p>
      </div>

      {/* image side */}
      <div style={{ width: "450px" }}>
        <img 
          src={image} 
          alt="about section" 
          style={{ width: "100%", height: "100%", objectFit: "cover" }} 
        />
      </div>
    </div>
  )
}

export default AboutSection
