import React from 'react'
import { MdEmail } from "react-icons/md";
import { FaPhoneVolume } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";

function Footer() {
  return (
    <>
    <div className='container-fluid p-5 text-center text-light ' style={{backgroundColor:'navy'}}>
      <h1>Contact With Us</h1>
      <h5><MdEmail />{'  '}resumebuilder@gmail.com</h5>
      <h5><FaPhoneVolume />{'  '}9846582512</h5>
      <h3>Contact With Us</h3>
      <div className='d-flex justify-content-center align-items-center w-100 gap-2' style={{fontSize:'30px'}}>
        <FaWhatsapp />
        <FaInstagram />
        <FaLinkedin />

      </div>
      <h2 className='mt-4'> Designed & built with <FaHeart style={{color:' #fd0808'}}/> using React</h2>

    </div>
    </>
  )
}

export default Footer