import React from 'react'
import './Slider.css'
import banner1 from '../img/banner1.webp'
import banner2 from '../img/banner2.webp'
import banner3 from '../img/banner3.webp'
import banner4 from '../img/banner4.webp'
import Carousel from "react-bootstrap/Carousel";
export default function Slider() {
  return (
    <div>
  <div className="slider-container">
      <Carousel  fade interval={2500} controls indicators1 pause={false}>
        <Carousel.Item>
          <img className="d-block w-100 slider-img" src={banner1} alt="Banner 1" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100 slider-img" src={banner2} alt="Banner 2" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100 slider-img" src={banner3} alt="Banner 3" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100 slider-img" src={banner4} alt="Banner 4" />
        </Carousel.Item>
      </Carousel>
    </div>
    </div>
  )
}
