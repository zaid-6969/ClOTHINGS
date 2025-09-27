import React from 'react'
import { useState } from 'react';
import './Navigation.css'
import { Link } from 'react-router-dom'

const Navigation = () => {
    const [showDropdown, setShowDropdown] = useState(false);
    return (
        <div style={{ position:"fixed",top:'0px', height: '55px', width: '100%', background: '#F5F5F5', color: '#1E1E1E',  zIndex: 1000, display: 'flex', justifyContent: 'space-around', alignItems: 'center'}}>
            <nav
                style={{
                    height: '100%',
                    width: '100%',
                    borderBottom: '1px solid #eee',
                    zIndex: 1000,
                    display: 'flex',
                    justifyContent: 'space-around',
                    alignItems: 'center'           
                }}
            >
                <div>
                    <img src="logo.png" alt="Logo" style={{ height: '20px' }} /> 
                </div>

                <ul style={{
                    listStyle: 'none',
                    margin: 0,
                    padding: 0,
                    display: 'flex',
                    gap: '0.5rem',                  
                    fontSize: '12px',                
                    textDecoration: 'none'
                }}>
                    <li style={{ marginRight: '0.5rem', listStyle: 'none' }}><Link to="/" style={{ textDecoration: 'none', color: '#1E1E1E'}}>Home</Link></li>
                    <li style={{ marginRight: '0.5rem', listStyle: 'none' }}><Link to="/about" style={{ textDecoration: 'none', color: '#1E1E1E' }}>About</Link></li>
                    <li style={{ marginRight: '0.5rem' }}><Link to="/contact" style={{ textDecoration: 'none', color: '#1E1E1E' }}>Contact</Link></li>
                    <li style={{ position: 'relative' }}
                        onMouseEnter={() => setShowDropdown(true)}
                        onMouseLeave={() => setShowDropdown(false)}>
                        <span style={{ cursor: 'pointer' }}>Categories ▾</span>
                        {showDropdown && (
                            <ul style={{
                                position: 'absolute',
                                top: '100%',
                                left: 0,
                                boxShadow: '0 2px 8px rgba(0, 0, 0, 1)',
                                padding: '0.5rem 0',
                                backgroundColor:'#fff',
                                margin: 0,
                                listStyle: 'none',
                                minWidth: '120px',
                            }}>
                                <li style={{ padding: '0.5rem 1rem' }}><Link to="/mens" style={{ textDecoration: 'none', color: 'inherit' }}>Men's</Link></li>
                                <li style={{ padding: '0.5rem 1rem' }}><Link to="/womens" style={{ textDecoration: 'none', color: 'inherit' }}>Women's</Link></li>
                                <li style={{ padding: '0.5rem 1rem' }}><Link to="/kids" style={{ textDecoration: 'none', color: 'inherit' }}>Kids</Link></li>
                            </ul>
                        )}
                    </li>
                </ul>

                <div style={{ display: 'flex', alignItems: 'center', gap: '4px',listStyle:'none' }}>
                    <li><Link to="/cart" style={{ textDecoration: 'none', color: 'inherit' }}>🛒 Your Cart</Link></li>
                </div>
            </nav>

        </div>
    )
}

export default Navigation
