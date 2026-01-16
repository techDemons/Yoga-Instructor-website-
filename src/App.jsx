import React from 'react'

import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutUs from './components/AboutUs';
import OurCourses from './components/OurCourses';
import { Carousel } from './AliceCarousel/Alice';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
const App = () => {

  return (
    <div>
      <Header/>
      <HeroSection/>
      <AboutUs/>
      <OurCourses/>
      <Testimonials/>
      <Footer/>
    </div>
  )
}

export default App