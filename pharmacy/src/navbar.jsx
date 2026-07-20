import React from 'react'
import './navbar.css'
export const NAVBAR = () => {
  return (
    <div className="navbar" >
      <ul className='contact-ul' id='container'>
        <li><h5>+1-800-PHARMACY</h5> <h5>Fast delivery in 30 min</h5></li>
        <li><h5>Download our app for 20% off first order!</h5></li>

      </ul>
        <ul className='logo-ul'id='container'>
          <li className='logo-text'>
            <div className="logo">M+</div>
            <div className="text"><h3>MediExpress</h3>
            <p>Fast, Safe, Reliable.</p></div>
          </li>
          <li className='searchbar'>
          <input type="text" placeholder='Search medicines, health products, lab tests...
'/></li>
          <li><button>Accounts</button> <button>Cart</button></li>
        </ul>
        <ul className='links-ul'>
            <li><a href="#">Medicine</a></li>
            <li><a href="#">Health Care</a></li>
            <li><a href="#">Personal Care</a></li>
            <li><a href="#">Lab Test</a></li>
            <li><a href="#">Consultions</a></li>
            <li><a href="#">upload Prescrption</a></li>
        </ul>
    </div>
  )
}
