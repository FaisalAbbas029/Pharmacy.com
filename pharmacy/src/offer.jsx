import React from 'react'
import './offer.css'
export const OFFER = () => {
  return (
    <div className="offer" id='container'>
        <h1>Special Payment Offer</h1>
        <div className="offer-wraper">
            {/* offer 1  */}
            <div className="offer-1">
                {/* upper div  */}
                <div className="upper">
                    <h2>5% Cashback</h2>
                    <p>On all health purchase</p>
                </div>
                 {/*  lower div  */}
                 <div className="lower">
                    <h2>Using Credit Card</h2>
                    <p>Limited time offer</p>
                 </div>
            </div>
            {/* offer 2 */}
            <div className="offer-2">
                {/* upper div  */}
                <div className="upper">
                    <h2>5% Cashback</h2>
                    <p>On all health purchase</p>
                </div>
                 {/*  lower div  */}
                 <div className="lower">
                    <h2>Using Credit Card</h2>
                    <p>Limited time offer</p>
                 </div>
            </div>
            {/* offer 3  */}
            <div className="offer-3">
                {/* upper div  */}
                <div className="upper">
                    <h2>5% Cashback</h2>
                    <p>On all health purchase</p>
                </div>
                 {/*  lower div  */}
                 <div className="lower">
                    <h2>Using Credit Card</h2>
                    <p>Limited time offer</p>
                 </div>
            </div>
        </div>
        <div className="offer-check">
            <h1>Ready To Save On Healthcare</h1>
            <p>Shooping with confidence knowing your payment are secure and rewards await!</p>
            <button className='btn1'>Start Shopping</button>
            <button className='btn2'>View All Offers</button>
        </div>
    </div>
  )
}
