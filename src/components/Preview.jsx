import { FaArrowLeft } from "react-icons/fa";
import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
import { FaDownload } from "react-icons/fa6";
import { FaHistory } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";
import Edit from './Edit';
import html2canvas from "html2canvas";

import jsPDF from "jspdf";
import { addDownloadHistApi } from "../Servieses/Allapis";
import { useEffect } from "react";

function Preview({userInput,finish,resumeId,setUserInput}) {
  const [editData,setEditData]=useState({
          personaldata:{
                fullname:"",
                jobtitle:"",
                location:""
            },
            contactdata:{
                email:"",
                phone:"",
                github:"",
                linkedin:"",
                portfolio:""
            },
            educationaldata:{
                collagename:"",
                coursename:"",
                university:"",
                passoutyear:""   
            },
            proffessionaldata:{
                jobrole:"",
                company:"",
                joblocation:"",
                duration:""
            },
            skills:[],
            summary:""
    
  })
  useEffect(()=>{
  editData !={} && setUserInput(editData)
  },[editData])
  console.log(userInput);

  const handledownload=async()=>{
    console.log("inside download");
      //taking screenshot of preview
      const input=document.getElementById("result")
      console.log(input);
      const canvas=await html2canvas(input,{scale:2})
      const imageURL=canvas.toDataURL("image/png")
    //download screenshot and genarate pdt
    const doc=new jsPDF()
    const pdtwidth=doc.internal.pageSize.getWidth()
    const pdfheight=doc.internal.pageSize.getHeight()

    const imgwdth=pdtwidth-40;
    const imghgt=(imgwdth*1.414);
    const x=(pdtwidth-imgwdth)/2
    const y=(pdfheight-imghgt)/2

    // place img into pdf

    doc.addImage(imageURL, 'PNG', x, y, imgwdth, imghgt)
    doc.save("resume.pdf")
      //get date
  const localTimeData=new Date()
const timestamp = `${localTimeData.toLocaleDateString()}, ${localTimeData.toLocaleTimeString()}`


  //add history api call
  try{
    const res=await addDownloadHistApi({
  ...userInput,
  imgUrl: imageURL,
  timestamp
})
    if(res.status===200){
      console.log(res)
    }
    else{
      console.log(res)
    }
  }catch(err){
    console.log(err)
    
  }
  }
  
  
  return (
    
      <Box component="section" className='' sx={{ p: 3,border: '1px bold grey',textAlign:'center'  }}>
        <Stack direction={'row'} sx={{justifyContent:'flex-end',paddingRight:'20px' ,alignContent:'center'}}>
           {/* download */}
          {
            finish &&
           
          
          <button onClick={handledownload} className='btn text-primary fs-3'>
          <FaDownload />
          </button>
          
          

          }
           {/* edit */}
          {
            finish &&
            <Edit resumeId={resumeId}  setEditData={setEditData}/>
          }
          
         
          
          {/* history */}
          {
            finish &&
            <Link className='btn text-primary fs-3' to={'/history'}>
          <FaHistory />
          </Link>
          }
          
          {/* back */}
          <Link style={{textDecoration:'none'}} to={'/instruction'} className=' fs-3 btn  text-primary'>
          <FaArrowLeft style={{fontSize:'25px'}} />Back
          </Link>

        </Stack>
     {
      userInput.personaldata.fullname!="" &&
       <Paper id='result' style={{ maxWidth: "500px", margin: "0 auto", padding: "20px" }} elevation={10} sx={{p:5}} >
        <h2 className="fw-bold">{userInput?.personaldata?.fullname}</h2>
        <h2 className="fw-bold">{userInput?.personaldata?.jobtitle}</h2>
        <p> <span>{userInput?.contactdata?.phone}</span><span>|</span>  <span>{userInput?.contactdata?.email}</span> <span>|</span><span>{userInput?.personaldata?.location}</span> </p>
        <p>
            <a href={userInput?.contactdata?.github}>{userInput?.contactdata?.github && 'GitHub link'}</a>
            <span>|</span>
            <a href={userInput?.contactdata?.linkedin}>{userInput?.contactdata?.linkedin && 'Linkedin link'}</a>
            <span>|</span>
            <a href={userInput?.contactdata?.portfolio}>{userInput?.contactdata?.portfolio && 'Portfolio link'}</a>
        </p>
        <Divider>SUMMARY</Divider>
        <p className='text-start'>{userInput?.summary}</p>

        <Divider>Education</Divider>
        <h1 style={{fontSize:'30px'}} className='fw-bold' >{userInput?.educationaldata?.coursename}</h1>
        <p><span>{userInput?.educationaldata?.collagename}</span><span>|</span><span>{userInput?.educationaldata?.university}</span><span>|</span><span>{userInput?.educationaldata?.passoutyear}</span></p>

        <Divider>Professional Experience</Divider>
        <h1 style={{fontSize:'30px'}} className='fw-bold' >{userInput?.proffessionaldata?.jobrole}</h1>
        <p><span>{userInput?.proffessionaldata?.company}</span><span>|</span><span>{userInput?.proffessionaldata?.joblocation}</span><span>|</span><span>{userInput?.proffessionaldata?.duration}</span></p>

        <Divider>Skills</Divider>



       <div className="d-flex flex-wrap mt-3 gap-2">
  {userInput.skills.map((val, index) => (
    <span 
      key={index} 
      className="badge rounded-pill bg-light text-dark border shadow-sm px-3 py-2"
      style={{ fontSize: '0.9rem', fontWeight: '500' }}
    >
      {val}
    </span>
  ))}
</div>

        </Paper>
     }
    </Box>
  )
}

export default Preview