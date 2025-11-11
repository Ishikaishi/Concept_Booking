import React,{useState} from 'react'
import newstyle from '../firstnewpage/Firstnewpage.module.css'
import eventimg1 from '../../images/image/Eventcalandarimg3.avif'
import eventimg2 from '../../images/image/Eventcalandarimg2.jpg'
import eventimg3 from '../../images/image/Eventcalandarimg1.avif'
import { useParams } from 'react-router-dom'
const Firstnewpage = () => {
 const { id } = useParams()
  const index = parseInt(id)
   const dataa = [{
     heading: ' The Gnadi J. Groove Collective',
     date: ' Wed, Jul 11 | C. Moore',
     abouts:'Step into an evening of lush harmonies and soulful improvisations with The Gnadi J. Groove Collective. Known for their expressive style and velvety sound, this celebrated quintet brings together some of the city’s finest jazz talents for a set that’s equal parts smooth and electrifying.',
     img: eventimg3,
      datetime:'Jul 11, 2035, 9:00 PM – 11:00 PM',
     place:'C. Moore, San Francisco, CA, USA',
      dollar:30.00
   },
   {
     heading: 'Luna Tamari Trio - Midnight Serenade',
     date: 'Wed, Jul 18 | C. Moore',
      abouts:'Join the acclaimed Luna Tamari Trio for an intimate night of jazz under the stars. Fresh from their European tour, Luna and her band promise a journey through classic standards and unexpected gems, delivered with elegance and passion.',
     img: eventimg2,
     datetime:'Jul 18, 2035, 8:30 PM – 10:30 PM',
     place:'C. Moore, San Francisco, CA, USA',
     dollar:30.00
   },
   {
     heading: 'Blue Hour: M.Z. Linden & Friends',
     date: 'Wed, Jul 25 | C. Moore',
      abouts:'Experience the golden hour of jazz with pianist M.Z. Linden and a handpicked ensemble of guest musicians. From silky piano runs to joyful horn solos, this gathering celebrates friendship and musical mastery. Settle in for a sophisticated evening, complemented by our signature menu and cocktails.',
     img: eventimg1,
      datetime:'Jul 25, 2035, 8:00 PM – 10:00 PM',
     place:'C. Moore, San Francisco, CA, USA',
     dollar:30.00
   }]
  const event = dataa[index];        
 const [quantity, setQuantity] = useState(1);
  const serviceFee = 0.75;
  const subtotal = event.dollar * quantity;
  const totalServiceFee = serviceFee * quantity;
  const total = subtotal + totalServiceFee;
  if (!event) {
    return <div>Event not found</div>;  
  }
  return (
    <>
    <div className={newstyle.backgrndd}>
      <div className={newstyle.eventcard}>
       
        <div className={newstyle.content}>
          <h1 className={newstyle.gnadiheading} >{event.heading}</h1>
          <p className={newstyle.date}>{event.date}</p>
          <div className={newstyle.abouts}>
             <p>{event.abouts}</p>
          </div>
         
          <button className={newstyle.buyTicket}>Buy Tickets</button>
        </div>

        <div className={newstyle.imageWrapper}>
          <img src={event.img} alt={event.heading} />
        </div>
        <div className={newstyle.timeLocation}>
          <h2>Time & Location</h2>
          <p>{event.datetime}</p>
          <p>{event.place}</p>
        </div>
        <div className={newstyle.tickets}>
          <h2>Tickets</h2>       
          <div className={newstyle.admission}>
            <div className={newstyle.type} >
              <p>Ticket type</p>
              <p className={newstyle.general}>General Admission</p>
            </div>
            <div className={newstyle.slash}>|</div>
            <div className={newstyle.price}>
              <p>Price</p>
              <p className={newstyle.dollar}>${event.dollar.toFixed(2)}</p>
              <p>+${serviceFee.toFixed(2)} ticket service fee</p>
            </div>
            <div className={newstyle.quantitybox}> 
            <p className={newstyle.quantity}>Quantity</p>
              <select
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
                className={newstyle.dropdown}
              >
                {[...Array(10)].map((_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1}
                    </option>
                ))}

              </select>
             </div>
          </div>
         
           <div className={newstyle.summary}>
            <div className={newstyle.line}>
              <div>Subtotal</div>
              <div>${subtotal.toFixed(2)}</div>
            </div>
            <div className={newstyle.line}>
              <div>Service fee</div>
              <div>${totalServiceFee.toFixed(2)}</div>
            </div>
            <div className={newstyle.totalamount}>
              <div>Total</div>
              <div>${total.toFixed(2)}</div>
            </div>
          </div>
          </div>
          <div  className={newstyle.checkoutwrap}>
          <button className={newstyle.checkout}>Checkout</button>
       </div>
        </div>
      </div>
   

    </>
  )
}

export default Firstnewpage