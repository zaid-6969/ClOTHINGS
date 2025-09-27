import React from 'react'
import Team from '../../components/Team/Team'
import Testimonials from '../../components/Testimonial/Testimonial'
import AboutSection from '../../components/AboutSection/AboutSection'

function About() {

  // probably should move this to a separate data file later 🤔
  const featuresList = [
    {
      title: "Future Designing",
      first: "We have only trending design",
      second: "the brand new clothes"
    },
    {
      title: "Selling",
      first: "We have only trending design",
      second: "the brand new clothes"
    },
    {
      title: "Custom Orders",
      first: "We have only trending design",
      second: "the brand new clothes"
    },
    {
      title: "Returning in 14 Days",
      first: "We have only trending design",
      second: "the brand new clothes"
    },
    {
      title: "Customize Service",
      first: "We have only trending design",
      second: "the brand new clothes"
    },
    {
      title: "Preservation Solution",
      first: "We have only trending design",
      second: "the brand new clothes"
    }
  ]

  return (
    <>
      {/* hero section */}
      <div style={{
        height: '60vh',
        width: '100%',
        marginTop: '55px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#1E3A5F',
        color: '#fff',
        flexDirection: 'column'
      }}>
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '45px' }}>Welcome to the About Page</h1>
          <h5 style={{ opacity: 0.5 }}>Home &gt; About</h5>
        </div>
        <p>Lorem ipsum dolor sit amet.</p>
      </div>

      <AboutSection />
      <Testimonials />

      {/* what we do section */}
      <div style={{
        minHeight: '55vh',
        backgroundColor: '#2a65b3ff',
        color: 'black',
        width: '100%',
        display: 'flex',
        flexWrap: "wrap",
        justifyContent: 'space-around',
        alignItems: 'center'
      }}>
        <div style={{
          width: "100%",
          display: 'flex',
          flexDirection: 'column',
          padding: '30px',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '10px'
        }}>
          <h1 style={{ fontSize: '46px', fontWeight: 'bold' }}>What we do</h1>

          <div style={{
            minHeight: "350px",
            width: "100%",
            display: 'flex',
            flexWrap: "wrap",
            gap: '100px',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            {featuresList.map((item, idx) => (
              <div key={idx} style={{ width: "250px", color: '#fff' }}>
                <h2>{item.title}</h2>
                <ul style={{
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  opacity: '0.5',
                  alignItems: 'start',
                  gap: '15px',
                  fontSize: '15px'
                }}>
                  <li>{item.first}</li>
                  <li>{item.second}</li>
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Team />
    </>
  )
}

export default About
