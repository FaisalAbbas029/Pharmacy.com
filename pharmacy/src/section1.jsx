import React from 'react'
import './section1.css'
import Headerimg from './assets/header.jpg'
export const SECTION1 = () => {
  return (
    <div className='section-1' id='container'>
      <h1>Best Selling Products</h1><p>Discover our most popular products trusted by thousands of customers for their health and wellness needs.</p>
      <div className="box-container">
        {/* box 1  */}
        <div className="box">
          <p>#1 Best Seller</p>
          <img src={Headerimg} alt="" />
          <h6>⭐⭐⭐⭐⭐(21334)</h6>
          <h3>Paracetamol 500mg</h3>
          <h5>Fast pain relief tablets</h5>
<div className="price">                     <h1>$8.99
$12.99
</h1>
<h2>Save $4.00</h2></div>
<button>Add to Card</button>
        </div>
        {/* box 2  */}
        <div className="box">
          <p>#2 Best Seller</p>
          <img src={Headerimg} alt="" />
          <h6>⭐⭐⭐⭐⭐(4525)</h6>
          <h3>Vitamin D3 + K2</h3>
          <h5>Bone health supplement</h5>
   <div className="price">
                       <h1>$24.99
$34.99 </h1>
<h2>Save $10.00</h2>
   </div>
<button>Add to Card</button>
        </div>
        {/* box 3  */}
        <div className="box">
          <p>#3 Best Seller</p>
          <img src={Headerimg} alt="" />
          <h6>⭐⭐⭐⭐⭐(384432)</h6>
          <h3>Omega-3 Fish Oil</h3>
          <h5>Heart health capsules</h5>
                   <div className="price">
                       <h1>$19.99
$27.99 </h1>
<h2>Save $8.00</h2>
                   </div>
<button>Add to Card</button>
        </div>
        {/* box 4  */}
        <div className="box">
          <p>#4 Best Seller</p>
          <img src={Headerimg} alt="" />
          <h6>⭐⭐⭐⭐⭐(54328)</h6>
          <h3>Multivitamin Complex  </h3>
          <h5>Daily wellness formula </h5>
          <div className="price">
              <h1>$32.99
$44.99 </h1>
<h2>Save $12.00</h2>
</div>
<button>Add to Card</button>
          </div>
        </div>
      </div>
)
}
