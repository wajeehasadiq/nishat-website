import React from 'react'
import './Women.css'
import category1 from '../img/category1.avif'
import category2 from '../img/category2.avif'
import category3 from '../img/category3.webp'
import category4 from '../img/category4.avif'
export default function Women() {
  return (
    <div>
          <div>

     <div className='cards-main-div'>
        <div><h1>WOMEN</h1></div>
        <div className='categoriesimg'>
            <div className='card-img1'><img src={category4} alt="" />
            <p>Pret</p></div>
            <div><img src={category2} alt="" />
            <p>Unstitched</p></div>
            <div><img src={category3} alt="" />
            <p>FTB</p></div>
            <div className='card-img4'><img src={category1} alt="" />
            <p>Bottoms</p></div>
            
        </div>
      
    </div>
  <p className='paradiv'>
Total Products: 1754</p>

   </div>
    </div>
  )
}
