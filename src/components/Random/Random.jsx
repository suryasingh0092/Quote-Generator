import React, { useState } from 'react'
import './Random.css' 
import twitter_icon from '../assets/letter-x_.png'
import reload_icon from '../assets/refresh.png'
import { useFormState } from 'react-dom'



const Random = () => {  

const [quote,setQuote] = useState({
      text: "The only way to do great work is to love what you do.",
      author: "Steve Jobs",
    });
  
  return (

    
    
    <div className='container'>
      
      <div className="quote">
        {quote.text}
      </div>

      <div className="line"></div>

      <div className="bottom"></div>

      <div className="author">{quote.author}</div>

      <div className="icons">
        <img src ={reload_icon} alt = ""/>
        <img src ={twitter_icon}alt = ""/>
      </div>
    </div>
  )
}

export default Random;
