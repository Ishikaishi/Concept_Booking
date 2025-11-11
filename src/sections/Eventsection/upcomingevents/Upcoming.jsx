import React from 'react'
import comingstyle from '../upcomingevents/Upcoming.module.css'
import eventimg1 from '../../../images/image/Eventcalandarimg1.avif'
import eventimg2 from '../../../images/image/Eventcalandarimg2.jpg'
import eventimg3 from '../../../images/image/Eventcalandarimg3.avif'
import { Link } from 'react-router-dom'
const upcoming = () => {
  
     const data = [{
        img: eventimg1,
        heading: ' The Gnadi J. Groove Collective',
        date: ' Wed, Jul 11 | C. Moore',
        info: ' More info'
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
      <div className={comingstyle.eventbackground}>
        <div className={comingstyle.eventheadings}>
          <h1>Upcoming Events</h1>
        </div>
        <div className={comingstyle.eventflex}>
          {data.map((datas, index) => (
            <div key={index} className={comingstyle.eventcard}>
              <div className={comingstyle.eventfleximg}>
                <img src={datas.img} alt="event" />
              </div>
              <div className={comingstyle.eventflexcontent}>
                <div className={comingstyle.eventflextext}>
                  <h3>{datas.heading}</h3>
                  <p>{datas.date}</p>
                  <p className={comingstyle.eventmoreinfo}>{datas.info}</p>
                </div> 
                <Link to={`/Firstnewpage/${index}`} >            
                <button className={comingstyle.eventbutton}>Buy Tickets</button>             
                </Link> 
              </div>
            </div>
          ))}
        </div>
        </div>



    </>
  )
}

export default upcoming