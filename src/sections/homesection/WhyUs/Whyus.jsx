import React from 'react'
import whyusstyle from '../WhyUs/Whyus.module.css'
import whyusimg1 from '../../../images/image/Whyusimg1.avif'
import whyusimg2 from '../../../images/image/Whyusimg2.avif'
import whyusimg3 from '../../../images/image/Whyusimg3.avif'
const Whyus = () => {
  return (
    <>

    <div id='#whyus' className={whyusstyle.whyustopics}>
      <div className={whyusstyle.whyustitle}>
        <h1>Why Us </h1>
        <div className={whyusstyle.whyusparagraph} >
        <p>C. Moore stands out for its exceptional live jazz experience, carefully crafted to delight music lovers and create unforgettable moments. Our venue is a blend of musical talent, cozy ambiance, and a rich cultural experience.</p>
        </div>
      </div>
      <div className={whyusstyle.whyuscard}>
         <div className={whyusstyle.whyuscontent}>
            <div>
              <img src={whyusimg1} alt="image" />
            </div>
            <div className={whyusstyle.whyustext} >
              <p className={whyusstyle.whyuslive}>Live Performances</p>
              <p className={whyusstyle.whyusmusical}>Musical Excellence</p>
              <p className={whyusstyle.whyuspara}>Enjoy live performances from talented artists, both local and international, showcasing the best of jazz music with passion and skill.</p>
          
            </div>
         </div>
         <div className={whyusstyle.whyuscontent}>
               <div>
              <img src={whyusimg2} alt="image" />
            </div>
            <div className={whyusstyle.whyustext}>
              <p className={whyusstyle.whyuslive}>Culinary Delights</p>
              <p className={whyusstyle.whyusmusical}>Savor the Flavors</p>
              <p  className={whyusstyle.whyuspara}>Indulge in our curated cocktail menu and dinner options while immersing yourself in the harmonious melodies of jazz, creating a sensory delight for your taste buds and ears.</p>
          
            </div>
         </div>
         <div className={whyusstyle.whyuscontent}>
              <div>
              <img src={whyusimg3} alt="image" />
            </div>
            <div className={whyusstyle.whyustext}>
              <p className={whyusstyle.whyuslive}>Intimate Setting</p>
              <p className={whyusstyle.whyusmusical}>Cozy Atmosphere</p>
              <p  className={whyusstyle.whyuspara}>Experience the magic of jazz in an intimate and cozy setting that enhances the connection between the music, the artists, and the audience, creating an unforgettable musical journey.</p>
          
            </div>
         </div>
      </div>
    </div>
    
    </>
  )
}

export default Whyus