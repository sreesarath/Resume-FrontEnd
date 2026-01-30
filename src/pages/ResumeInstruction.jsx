import React from 'react'
import { Row ,Col, Button } from 'react-bootstrap'
import { MdFolderCopy } from "react-icons/md";
import { FaFileDownload } from "react-icons/fa";
import { Link } from 'react-router-dom';


function ResumeInstruction() {
  return (
    <div className='container'>
      <h4 className='text-center fw-bold mt-4 mb-4 mt-md-5 mb-md-5'>Create a job-winning Resume in minutes</h4>
      <Row className='mx-3 p-3 mx-md-5 p-md-5 '>
        <Col sx={12} md={6} className='d-flex align-items-center justify-content-center mb-4 mb-md-0'>
      <div className='w-100 w-md-75 border border-2 shadow rounded text-center p-4 p-md-5 d-flex flex-column align-items-center '>
           <MdFolderCopy style={{fontSize:'40px',color:'blue'}} />
       <div className='mt-3'>
          <h3 className='fw-bold' >Add Your Information</h3>
         
        <p className='fw-bold'>Add Pre-Written Examples To Each Section</p>
        <h4 className='fw-bold'>Step 1</h4>
       </div>
      </div>
        </Col>
        
        <Col sx={12}  md={6} className='d-flex align-items-center justify-content-center'>
       <div className='w-100 w-md-75 border border-2 shadow rounded  p-4 p-md-5 d-flex flex-column align-items-center text-center'>
         <FaFileDownload style={{fontSize:'40px',color:'red'}}/>
        <div className='mt-3'>
          <h3 className='fw-bold'>Download Your Resume</h3>
          <p className='fw-bold'>Download And Start Applying</p>
        <h4 className='fw-bold'>Step 2</h4>

        </div>

       </div>
        </Col>
          <Link to="/form">
      <div className='text-center mt-4 mt-md-5' style={{marginTop:'50px'}}>
        <Button style={{backgroundColor:'navy',color:'white'}} variant="contain">LETS STARTS</Button>
      </div>
      </Link>
      </Row>

    </div>
  )
}

export default ResumeInstruction