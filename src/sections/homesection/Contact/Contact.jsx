import React,{useState} from 'react'
import constyle from '../Contact/contact.module.css'
const Contact = () => {
     const[name,setname]=useState('')
     const[mail,setMail]=useState('')
     const[error,setError]=useState({})
    //  const[number,setNumber]=useState('')
    //  const[password,setPassword]=useState('')

   const post=()=>{
      const newErr={}
      if(!name.trim()){
            newErr.name='Enter your first name'
    }
    
    if(!mail.trim()){
             newErr.mail='Enter a email address like example@mysite.com'
    }
     else if(!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(mail)){
            newErr.mail='Enter a email address like example@mysite.com'
        }
   setError(newErr)
     return Object.keys(newErr).length===0
    }        
  return (
    <>
      <div className={constyle.contactcontent} >
        <div>
          <h1>Contact</h1>
        </div>
        <div className={constyle.contactrightcontent}>
          <p>Reach Out to Us</p>
          <p>For inquiries, reservations, or collaborations, feel free to contact us. We are here to assist you and make your jazz experience with us memorable.</p>
         
             <div className={constyle.name}>
              <div>
                <label htmlFor="firstname">FirstName*</label>
                <input type="text"  id="firstname" value={name} onChange={(e)=>setname(e.target.value)} />
                  {error.name?<p className={constyle.Error}>{error.name}</p>:''}
              </div>
              <div>
                <label htmlFor="lastname">LastName</label>
                <input type="text" id="lastname" />
              </div>
            </div>
           
           <div className={constyle.verification}>
           <label htmlFor="mail" className={constyle.mail} >Email*</label>
            <input type="email"  id="mail" value={mail} onChange={(e)=>setMail(e.target.value)} />
            {error.mail?<p className={constyle.Error}>{error.mail}</p>:''}
            <label htmlFor="comment">Write a message</label>
            <input type="text" name="" id="comment" />
           <div>
            </div>
          <button className={constyle.contactbutton} onClick={post} >Submit</button>
           </div>
        </div>

      </div>
    </>
  )
}

export default Contact