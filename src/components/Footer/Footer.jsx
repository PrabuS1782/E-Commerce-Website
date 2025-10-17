import React from 'react'
import './Footer.css'
// import footerLogo from "../assets/logo.png"
// import InstaIcon  from  '../assets/instagram_icon.png'
// import pinterestIcon from '../assets/pintester_icon.png'
// import whatsappIcon from '../assets/whatsapp_icon.png'

const Footer = () => {
  return (
    <div className='footer'>
         <div className="top">
            <img src=" https://res.cloudinary.com/dw5s9nvhe/image/upload/v1759170604/my_assets/istndnsxjxvipqqwxqjq.png" alt="" />
            <h1>FASHION</h1>
         </div>
         <ul className='footer-menu'>
             <li>Company</li>
             <li>Products</li>
             <li>Offices</li>
             <li>About</li>
             <li>Contact</li>
         </ul>
         
         <div className="social-icons">
            <img src= "https://res.cloudinary.com/dw5s9nvhe/image/upload/v1759170603/my_assets/ovwomsgy9za1v6rnbgzb.png" alt="" />
            <img src= "https://res.cloudinary.com/dw5s9nvhe/image/upload/v1759170615/my_assets/qhgpe5amhjrryjvxus3y.png" alt="" />
            <img src= "https://res.cloudinary.com/dw5s9nvhe/image/upload/v1759170669/my_assets/ynahxgwxwc8za0drgqbe.png" alt="" />

         </div>
         <hr className='footer-line' />
         <div className='Copyright'>
            <p>© Copyright All Rights Resreved 2002-2025</p>
         </div>
    </div>
  )
}

export default Footer