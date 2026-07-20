import React from 'react'
import './header.css'
import headerimg from './assets/header.jpg'
export const HEADER = () => {
  return (
    <div className="header" id='container'>
    <div className="text-wraper">
            <h1>Your Health, <span>Delivered Fast</span>
        </h1>
        <p>Get medicines, health supplements, and wellness products delivered to your doorstep in just 30 minutes. Safe, reliable, and affordable healthcare at your fingertips.</p>
        <div className="items">
            <h5>⭐⭐⭐⭐⭐ <span>4.8/5 (12k+ reviews)</span> FDA Approved</h5>
        
        </div>
        <div className="btn-wraper">
            <button className='btn1'>Order Now</button>
            <button className='btn2'>Upload Prescription</button>
        </div>
    </div>
    <div className="img-wraper">
        <img src={headerimg} alt="" />
    </div>
    </div>
  )
}

