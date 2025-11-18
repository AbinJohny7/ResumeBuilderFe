import React from 'react'
import { FaEnvelope } from "react-icons/fa6";
import { IoPhonePortraitOutline } from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
   
    <>
  <div style={{height:340,backgroundColor:"#350463",width:"100%"}} className='bg text-center text-light p-5 mt-5'>
    <h4>Contact</h4>
    <h6  className='mt-4 fs-6 fs-md-5 '>
      <FaEnvelope className='me-2' />abinjohny184@gmail.com
    </h6>
    <h6>
      <IoPhonePortraitOutline  className='me-2'/>
      9996665444
    </h6>
    <br />
    <h5>Connect With Us</h5>
    <div className='d-flex justify-content-center align-items-center gap-2 fs-5 mt-2'>
    <FaWhatsapp />
    <FaInstagram />
    <FaLinkedin />

    </div>
    <p className='mt-3'> 
      <i>Designed &  built With Using React</i>
    </p>

  </div>

    </>
  )
}

export default Footer