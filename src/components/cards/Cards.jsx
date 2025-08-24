import React from 'react'
import './Cards.css'
import card1 from '../img/card1.webp'
import card2 from '../img/card2.avif'
import card3 from '../img/card3.avif'
import card4 from '../img/card4.webp'
import card5 from '../img/card5.avif'
import card6 from '../img/card6.avif'
export default function Cards() {
    
  return (
    <div>
        <h1 className='c-heading'>SHOP BY CATEGORY</h1>
        < hr/>
        
        <div className='main-images'>
            <div className='imgdiv1'><img src={card1} alt=""  />
            <p>UNSTITCHED</p></div>
            <div className='images2'>
                <div><img src={card2} alt="" />
                <p>LUXURY</p></div>
            <div><img src={card3} alt="" />
            <p>READY TO STITCH</p></div>
            </div>
        </div>


        <div  className='main-images'>

             <div className='images3'>
                <div><img src={card5} alt="" />
                    <p>MEN</p></div>
            <div><img src={card6} alt="" /> 
            <p>FREEDOM TO BUY</p></div>
            </div>
            <div className='card4img'><img src={card4} alt="" />
            <p>PRET</p></div>
           
        </div>

    </div>
  )
}
