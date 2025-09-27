import React from "react";

const teamMembers = [
  {
    name: "Sophia Carter",
    role: "Founder & Creative Director",
    image: "https://i.pravatar.cc/300?img=5",
    bio: "Leads our vision and design philosophy, blending timeless elegance with modern trends."
  },
  {
    name: "Aarav Patel",
    role: "Head of Operations",
    image: "https://i.pravatar.cc/300?img=12",
    bio: "Oversees production, ensuring every piece meets our high-quality standards."
  },
  {
    name: "Emily Johnson",
    role: "Marketing Manager",
    image: "https://i.pravatar.cc/300?img=20",
    bio: "Connects our brand to the world through storytelling and creative campaigns."
  },
  {
    name: "Noah Williams",
    role: "Lead Designer",
    image: "https://i.pravatar.cc/300?img=30",
    bio: "Transforms ideas into fashion-forward designs that our customers love."
  }
];

function Team() {
  // just to check if data is loading fine
  console.log("Team members:", teamMembers);

  return (
    <section style={{ padding: "40px 0", background: "#f9f9f9" }}>
      <h2
        style={{
          textAlign: "center",
          marginBottom: "25px",
          fontSize: "2rem",
          fontWeight: "600"
        }}
      >
        Meet Our Team
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "25px",
          margin: "0 auto",
          width: "90%", // lol not exact but works
        }}
      >
        {teamMembers.map((member, index) => (
          <div
            key={index}
            style={{
              background: "#fff",
              borderRadius: "10px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
              padding: "20px",
              textAlign: "center"
            }}
          >
            <img
              src={member.image}
              alt={member.name}
              style={{
                width: "100%",
                height: "230px", // slightly smaller than before
                objectFit: "cover",
                borderRadius: "6px",
                marginBottom: "10px"
              }}
            />
            <h3 style={{ margin: "8px 0" }}>{member.name}</h3>
            <p
              style={{
                fontWeight: "500",
                color: "#777", // changed from #888 randomly
                marginBottom: "8px"
              }}
            >
              {member.role}
            </p>
            <p style={{ fontSize: "0.9rem", color: "#444" }}>{member.bio}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Team;
