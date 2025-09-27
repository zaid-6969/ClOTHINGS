import React from 'react'
import Card from '../../components/Card/Card'
import image1 from '../../assets/img/mens/pant1.webp'
import image2 from '../../assets/img/mens/shirt1.webp'
import image3 from '../../assets/img/mens/paint2.webp'
import image4 from '../../assets/img/mens/shirt2.webp'
import image5 from '../../assets/img/mens/paint3.webp'
import image6 from '../../assets/img/mens/shirt3.webp'
import image7 from '../../assets/img/mens/paint4.webp'
import image8 from '../../assets/img/mens/shirt4.webp'
import image9 from '../../assets/img/mens/paint5.webp'
import image10 from '../../assets/img/mens/shirt5.webp'
import image11 from '../../assets/img/mens/pant6.webp'
import image12 from '../../assets/img/mens/shirt6.webp'
import image13 from '../../assets/img/mens/pant7.webp'
import image14 from '../../assets/img/mens/shirt7.webp'
import image15 from '../../assets/img/mens/pant8.webp'
import image16 from '../../assets/img/mens/shirt8.webp'
import image17 from '../../assets/img/mens/pant9.webp'
import image18 from '../../assets/img/mens/shirt9.webp'
import image19 from '../../assets/img/mens/pant10.webp'
import image20 from '../../assets/img/mens/shirt10.webp'

const Mens = () => {
  const dress = [
    {
      id: 1,
      image: image1 || null,
      title: "Wrong",
      description: "Elegant Red Evening Dress",
      price: 120,
    },
    {
      id: 2,
      image: image2 || null,
      title: "Alen Solly",
      description: "Elegant Red Evening Dress",
      price: 120,
    },
    {
      id: 3,
      image: image3 || null,
      title: "Peter England",
      description: "Elegant Red Evening Dress",
      price: 120,
    },
    {
      id: 4,
      image: image4 || null,
      title: "Wrong",
      description: "Elegant Red Evening Dress",
      price: 120,
    },
    {
      id: 5,
      image: image5 || null,
      title: "Indian Gradge",
      description: "Elegant Red Evening Dress",
      price: 120,
    },
    {
      id: 6,
      image: image6 || null,
      title: "Indian Trind",
      description: "Elegant Red Evening Dress",
      price: 120,
    },
     {
      id: 7,
      image: image7 || null,
      title: "Indian Gradge",
      description: "Elegant Red Evening Dress",
      price: 120,
    },
     {
      id: 8,
      image: image8 || null,
      title: "Indian Gradge",
      description: "Elegant Red Evening Dress",
      price: 120,
    },
      {
      id: 9,
      image: image9 || null,
      title: "Indian Gradge",
      description: "Elegant Red Evening Dress",
      price: 120,
    },
     {
      id: 10,
      image: image10 || null,
      title: "Indian Gradge",
      description: "Elegant Red Evening Dress",
      price: 120,
    },
     {
      id: 11,
      image: image11 || null,
      title: "Indian Gradge",
      description: "Elegant Red Evening Dress",
      price: 120,
    },
     {
      id: 12,
      image: image12 || null,
      title: "Indian Gradge",
      description: "Elegant Red Evening Dress",
      price: 120,
    },
     {
      id: 13,
      image: image13 || null,
      title: "Indian Gradge",
      description: "Elegant Red Evening Dress",
      price: 120,
    },
     {
      id: 14,
      image: image14 || null,
      title: "Indian Gradge",
      description: "Elegant Red Evening Dress",
      price: 120,
    },
     {
      id: 15,
      image: image15 || null,
      title: "Indian Gradge",
      description: "Elegant Red Evening Dress",
      price: 120,
    },
     {
      id: 16,
      image: image16 || null,
      title: "Indian Gradge",
      description: "Elegant Red Evening Dress",
      price: 120,
    },
     {
      id: 17,
      image: image17 || null,
      title: "Indian Gradge",
      description: "Elegant Red Evening Dress",
      price: 120,
    },
     {
      id: 18,
      image: image18 || null,
      title: "Indian Gradge",
      description: "Elegant Red Evening Dress",
      price: 120,
    },
     {
      id: 19,
      image: image19 || null,
      title: "Indian Gradge",
      description: "Elegant Red Evening Dress",
      price: 120,
    },
      {
      id: 20,
      image: image20 || null,
      title: "Indian Gradge",
      description: "Elegant Red Evening Dress",
      price: 120,
    },
  ]

  return (
    <>
      <div style={{
        height: '60vh',
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#1E3A5F',
        color: '#fff',
        flexDirection: 'column'
      }}>
        <h1>Welcome to Men's Section</h1>
        <p>If you have any questions, feel free to reach out!</p>
      </div>
      <Card data={dress} />
    </>
  )
}

export default Mens
