import React from 'react'
import { Row,Col } from 'react-bootstrap'
import Steps from '../components/Steps'
import Preview from '../components/Preview'
import { useState } from 'react'

function UserForm() {

  const [finish,setFinish]=useState(false)
   const [resumeId,setResumeId]=useState(null);
   const [userInput,setUserInput]=React.useState({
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
  
  return (
    <div>

      {
  finish ? (
    <Row className="min-vh-100 justify-content-center align-items-center">
      <Col sm={12} md={10} lg={12}>
        <Preview
          userInput={userInput}
          setUserInput={setUserInput}
          resumeId={resumeId}
          finish={finish}
        />
      </Col>
    </Row>
  ) : (
    <Row>
      <Col sm={12} md={6}>
        <Steps
          setResumeId={setResumeId}
          userInput={userInput}
          setFinish={setFinish}
          setUserInput={setUserInput}
        />
      </Col>
      <Col sm={12} md={6}>
        <Preview
          resumeId={resumeId}
          userInput={userInput}
          setUserInput={setUserInput}
          finish={finish}
        />
      </Col>
    </Row>
  )
}


    </div>
  )
}

export default UserForm
