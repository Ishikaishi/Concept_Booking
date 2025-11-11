import React from 'react'
import aboutstyle from '../Aboutsection/Aboutsection.module.css'
import aboutimg from '../../../images/image/Aboutimg.avif'
const Aboutsection = () => {
  return (
    <>
    <div className={aboutstyle.aboutall}>
      <div className={aboutstyle.aboutcontent}>
        <h1>About</h1>
        <p>Our story</p>
       <p className={aboutstyle.aboutsubtitile}>At C. Moore, we offer a sophisticated jazz experience in an intimate setting with live performances by talented local and international artists. Our curated cocktail menu and dinner options enhance the musical journey, creating a rich and cozy ambiance for our guests.</p>
      </div>
      <div className={aboutstyle.aboutflex}>
        <div className={aboutstyle.aboutfleximg}>
          <img src={aboutimg} alt="image" />
        </div>
        <div className={aboutstyle.aboutflextext}>
          <p>Dedicated to providing an exceptional musical atmosphere, we aim to bring together jazz enthusiasts and create memorable experiences through our carefully curated events. Join us for an evening filled with rhythm, harmony, and the spirit of jazz.</p>
        </div>
      </div>

    </div>


    
    </>
  )
}

export default Aboutsection