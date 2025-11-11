import React from 'react'
import soulstyle from '../soulfulsection/soulful.module.css'
import soulfulimg from '../../../images/image/soulfulimg.avif'
const Soulfulsection = () => {
  const handleclick=()=>{
     const section =document.getElementById('#whyus')
     if(section){
      section.scrollIntoView({behavior:'smooth'})
     }
  }
  return (
    <>
      <div className={soulstyle.background}>   
        <img src={soulfulimg} alt="image" />
        <div className={soulstyle.soulcontent}>
          <h1>Soulful Jazz Experience </h1>
          <p>Immerse in Musical Magic</p>
          <div >
            <button  onClick={handleclick} className={soulstyle.soulbutton}>Explore More</button>
          </div>
        </div>
      </div>
    </>


  )
}

export default Soulfulsection