import React from 'react'

function Footer() {
  return (
    <div 
      style={{
        minHeight: "45vh",
        background: "#1e3a5f",
        color: "#fff",
        width: "100%",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-around",
        alignItems: "center",
        // padding: "20px 10px",
        // TODO: make this responsive properly later
      }}
    >
      {/* left box */}
      <div 
        style={{
          width: "350px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: "10px"
        }}
      >
        <h2>Welcome to Shoppse</h2> 
        {/* lol typo but leaving it for now */}
        <p style={{ opacity: 0.7, fontSize: "14px" }}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. 
          Eveniet, obcaecati! (replace this later 🙃)
        </p>
      </div>

      {/* quick links */}
      <ul 
        style={{
          listStyle: "none",
          width: "200px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: 0,
          gap: "8px"
        }}
      >
        <h3 style={{ marginBottom: "10px" }}>Quick Links</h3>
        <li style={{ cursor: "pointer" }}>🏠 Home</li>
        <li style={{ cursor: "pointer" }}>ℹ️ About</li>
        <li style={{ cursor: "pointer" }}>📞 Contact</li>
      </ul>

      {/* socials */}
      <div 
        style={{
          width: "200px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px"
        }}
      >
        <h3>Follow Us</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li>📸 Instagram</li>
          <li>📘 Facebook</li>
          <li>🐦 Twitter</li>
          <li>▶️ Youtube</li>
        </ul>
      </div>
    </div>
  )
}

export default Footer
