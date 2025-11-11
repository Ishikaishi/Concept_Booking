import React from 'react'
import Footstyle from '../Footer/Footer.module.css'
import fooimg from '../../images/image/Footimg.avif'
const Footer = () => {
  return (

    <>
      <div className={Footstyle.footer}>
        <hr className={Footstyle.line} />

        <div className={Footstyle.top}>
          <h1>C. Moore</h1>
          <img src={fooimg} alt="footer banner" className={Footstyle.banner} />
        </div>
        <div className={Footstyle.container}>
          <div className={Footstyle.column}>
            <h3>Join our mailing list</h3>
            <label htmlFor="mail">Email *</label>
            <div className={Footstyle.flex}>
              <input type="email" id="mail" />
              <button >Subscribe</button>
            </div>
            <div className={Footstyle.checkbox}>
              <input type="checkbox" id="subscribe" />
              <p> <label htmlFor="subscribe">I want to subscribe to your mailing list.</label></p>
            </div>
          </div>
          <div className={Footstyle.column2}>
            <div>
              <p>123-456-7890</p>
              <p>info@mysite.com</p>
            </div>
            <div> <p>500 Terry Francine St. San Francisco, CA 94158</p> </div>

          </div>
          <div className={Footstyle.column3}>
            <div><p>Privacy Policy</p>
              <p>Accessibility Statement</p></div>
            <div><p>© 2035 by C. Moore. Powered and secured by <span>Wix</span></p></div>

          </div>
        </div>

        <hr className={Footstyle.bottomline} />
      </div>

    </>

  )
}

export default Footer