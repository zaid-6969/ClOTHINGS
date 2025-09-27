import React from 'react'
import Card from '../../components/Card/Card'
import image1 from '../../assets/img/kids/kids1.webp'
import image2 from '../../assets/img/kids/kids2.webp'
import image3 from '../../assets/img/kids/kids3.webp'
import image4 from '../../assets/img/kids/kids4.webp'
import image5 from '../../assets/img/kids/kids5.webp'
import image6 from '../../assets/img/kids/kids6.webp'
import image7 from '../../assets/img/kids/kids7.webp'
import image8 from '../../assets/img/kids/kids8.webp'
import image9 from '../../assets/img/kids/kids9.webp'
import image10 from '../../assets/img/kids/kids10.webp'

const Kids = () => {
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
        <h1>Welcome to Kid's Section</h1>
        <p>If you have any questions, feel free to reach out!</p>
      </div>
      <Card data={dress} />
    </>
  )
}

export default Kids
