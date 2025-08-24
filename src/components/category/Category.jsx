import React from 'react'
import './Category.css'
import cart1 from '../img/chapal.avif'
import cart2 from '../img/bag.webp'
import cart3 from '../img/duppata.webp'
import cart4 from '../img/frok.webp'
export default function Category() {
  return (
    <div className='CATEGORY-IMG'>
        <div><img src={cart1} alt="" />
        <p>FOOTWEAR</p></div>
        <div><img src={cart2} alt="" />
        <p>BAGS</p></div>
        <div><img src={cart3} alt="" />
    <p>WRAPS</p></div>
        <div><img src={cart4} alt="" />
        <p>HUES</p></div>
    </div>
  )
}
