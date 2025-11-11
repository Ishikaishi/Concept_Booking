import React from 'react'
import { Link } from 'react-router-dom'
import style from '../Navbar/Navbar.module.css'
import { CgProfile } from "react-icons/cg";

const Navbar = () => {
  return (
    <>
      <div>
        <div className={style.navbackgrnd}>

          <div>C.Moore</div>
          <div className={style.navright}>
            <div>
            <Link to={'/'}>Home</Link>
            </div>
            <div>
            <Link to={'/event'}>Events</Link>
            </div>
            <div>
              
                <CgProfile className={style.profileicon} />
              
              
                <Link to={'/login'} className={style.logintext}> Login </Link>
              
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default Navbar