import React from 'react'
import Navbar from './navbar/Navbar'
import Slider from './slider/Slider'
import Slider2 from './slider2/Slider2'
import Cards from './cards/Cards'
import Category from './category/Category'
import Footer from './footer/Footer'

export default function Home() {
  return (
    <div>
        <Navbar/>
        <Slider/>
        <Slider2/>
        <Cards/>
        <Category/>
        <Footer/>
    </div>
  )
}
