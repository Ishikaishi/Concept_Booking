import React from 'react'
import Soulfulsection from '../../sections/homesection/soulfulsection/Soulfulsection'
import Aboutsection from '../../sections/homesection/Aboutsection/Aboutsection'
import Eventcalandar from '../../sections/homesection/Eventcalender/Eventcalander'
import Whyus from '../../sections/homesection/WhyUs/Whyus'
import Contact from '../../sections/homesection/Contact/Contact'

const Home = () => {
  return (
    <>
     <Soulfulsection />
    <Aboutsection />
    <Eventcalandar /> 
    <Whyus />
    <Contact />
    
    </>
    
  )
}

export default Home