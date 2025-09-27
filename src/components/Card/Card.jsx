import React, { useContext /*, useState */ } from 'react'
import '../Card/Card.css'
import { FaHeart, FaShoppingCart } from "react-icons/fa"
import { CartContext } from "../../pages/Cartcontext/Cartcontext"

const Card = ({ data }) => {
  const { addToCart } = useContext(CartContext)  

  // const [liked, setLiked] = useState(false)

  // quick toggle for favs (might expand later 🤔)
  // const toggleLike = () => {
  //   setLiked(!liked)
  // }

  return (
    <div className="card-container">
      {data && data.length > 0 ? (
        data.map((dress) => (
          <div key={dress.id} className="card"> 
            
            {/* image */}
            <div className="image-container">
              {dress.image ? (
                <img src={dress.image} alt={dress.description || "product"} />
              ) : (
                <div style={{ height: "200px", background: "#eee", display: "flex", justifyContent: "center", alignItems: "center" }}>
                  <span style={{ opacity: .6 }}>No Image</span>
                </div>
              )}
            </div>

            {/* actions */}
            <div className="options">
              <button onClick={() => addToCart(dress)} className="cart-btn">
                <FaShoppingCart /> Add to Cart
              </button>
              {/* <button onClick={toggleLike} className={`heart-btn ${liked ? "active" : ""}`}>
                <FaHeart /> 
              </button> */}
            </div>

            {/* details */}
            <div className="details">
              <p style={{ opacity: 0.6, fontSize: '14px' }}>{dress.title}</p>
              <p className="desc">{dress.description || "No description available"}</p>
              <p className="price">₹{dress.price}</p>
            </div>
          </div>
        ))
      ) : (
        <p style={{ textAlign: "center", marginTop: "40px" }}>No items found 😕</p>
      )}
    </div>
  )
}

export default Card
