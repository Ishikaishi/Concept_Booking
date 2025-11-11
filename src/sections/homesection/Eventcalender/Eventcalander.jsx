import React from 'react'
import eventstyle from '../Eventcalender/Eventcalandar.module.css'
import eventimg1 from '../../../images/image/Eventcalandarimg1.avif'
import eventimg2 from '../../../images/image/Eventcalandarimg2.jpg'
import eventimg3 from '../../../images/image/Eventcalandarimg3.avif'
import { Link } from 'react-router-dom'

const Eventcalander = () => {
  const data = [{
    img: eventimg1,
    heading: ' The Gnadi J. Groove Collective',
    date: ' Wed, Jul 11 | C. Moore',
    info: ' More info',

  },
  {
    img: eventimg2,
    heading: 'Luna Tamari Trio - Midnight Serenade',
    date: 'Wed, Jul 18 | C. Moore',
    info: 'More info',
  },
  {
    img: eventimg3,
    heading: 'Blue Hour: M.Z. Linden & Friends',
    date: 'Wed, Jul 25 | C. Moore',
    info: 'More info',
  }]
  return (
     <>
      <div className={eventstyle.eventbackground}>

        <div className={eventstyle.eventheadings}>
          <h1>Events Calendar</h1>
          <hr />
          <p>Don't Miss Out! Stay tuned for our upcoming jazz nights and special performances. Experience the best of live jazz in our unique venue.</p>
        </div>
        <div className={eventstyle.eventflex}>
          {data.map((datas, index) => (
            <div key={index} className={eventstyle.eventcard}>
              <div className={eventstyle.eventfleximg}>
                <img src={datas.img} alt="event" />
              </div>
              <div className={eventstyle.eventflexcontent}>
                <div className={eventstyle.eventflextext}>
                  <h3>{datas.heading}</h3>
                  <p>{datas.date}</p>
                  <p className={eventstyle.eventmoreinfo}>{datas.info}</p>
                </div>
              <Link to={`/Firstnewpage/${index}`} > 
                <button className={eventstyle.eventbutton}>Buy Tickets</button>
            </Link>
              </div>
            </div>
          ))}
        </div>
        </div>
        
      </>

      )
}

      export default Eventcalander