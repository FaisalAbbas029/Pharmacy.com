import React from 'react'
import './footer.css'
export const FOOTER = () => {
  return (
    <div className='footer' id='container'>
        {/* footer links  */}
        <div className="footer-links">
            <div className="logo-container">
         <div className="logo">
            <h1>M+</h1>
            <div className="logotext"><h2>MediExpress</h2>
            <p>Fast. Safe. Reliable.</p>
            </div>
        </div>
        <p>Your trusted online pharmacy delivering medicines, health supplements, and wellness products right to your doorstep in 30 minutes.</p>
        <p>+1-800-PHARMACY</p>
        <p>support@mediexpress.com</p>
        <p>24/7 Customer Support</p>
        <ol>
            <li><a href="#">fb</a></li>
            <li><a href="#">tw</a></li>
            <li><a href="#">in</a></li>
            <li><a href="#">li</a></li>
        </ol>
       </div>
       {/* links  */}
       <div className="links">
        <h1>Quick Links</h1>
        <ul>
            <li><a href="#">Medicines</a></li>
            <li><a href="#">Health Supplies</a></li>
            <li><a href="#">Personal Care</a></li>
            <li><a href="#">Medical Devices</a></li>
            <li><a href="#">Lab Test</a></li>
            <li><a href="#">Oline Contasation</a></li>
        </ul>
       </div>
       {/* Health conditions  */}
       <div className="links">
        <h1>Health Conditions</h1>
        <ul>
            <li><a href="#">Diabetes Care</a></li>
            <li><a href="#">Heart Care</a></li>
            <li><a href="#">Mental Care</a></li>
            <li><a href="#">Men's Care</a></li>
            <li><a href="#">Women's Care</a></li>
            <li><a href="#">Child Care</a></li>
        </ul>
       </div>
       {/* Company  */}
       <div className="links">
        <h1>Company</h1>
        <ul>
            <li><a href="#">About</a></li>
            <li><a href="#">Career</a></li>
            <li><a href="#">Press</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Partnerships</a></li>
            <li><a href="#">Investor Relations</a></li>
        </ul>
       </div>
       {/* Support  */}
       <div className="links">
        <h1>Support</h1>
        <ul>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Track Order</a></li>
            <li><a href="#">Return Policy</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms Of Services</a></li>
            <li><a href="#">Contact Us</a></li>
        </ul>
       </div>
        </div>
       {/* updated */}
       <div className="updated">
        <ul>
            <li>Stay Updated</li>
            <li>Get the latest tips, produts updates and exclusive offer.</li>
        </ul>
        <ul>
            <input type="text" placeholder='Enter your email' />
            <button>Subscribe</button>
        </ul>
       </div>
       <div className="copyright">
        <p>© 2026 Medi express all rights reserved | Licenced in all 50 States</p>
       </div>
    </div>
  )
}
