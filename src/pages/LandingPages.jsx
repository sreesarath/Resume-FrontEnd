import React from 'react'
import img from '../assets/bg-new.jpg'
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
import { Row } from 'react-bootstrap';
import { Col } from 'react-bootstrap';
import img2 from '../assets/bg-2.jpg'
import tesImg from '../assets/testimonyimg.jpg'

function LandingPages() {
  const backgrund = {
    backgroundImage: `url(${img})`,
    height: '90vh',
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed'

  }
  const backgroundSec={
    backgroundImage:`url(${img2})`,
    height:'90vh',
    backgroundRepeat:'no-repeat',
    backgroundPosition:'center',
    backgroundAttachment:'fixed',
    backgroundSize:'cover'

  }
  return (
    <div>
      <div className='container-fluid d-flex align-items-center  justify-content-center' style={backgrund}>
        <div className=' text-center w-50 border border-3 shadow rounded p-3' style={{ backgroundColor: 'rgb(255,255,255,0.3)', paddingTop: '180px', width: '419px', textShadow: '3px 3px 5px navy', backdropFilter: 'Blur' }}>
          <h3 style={{ fontWeight: '700', fontSize: '35px' }}>Designed to get hired.</h3>
          <h4 style={{ fontWeight: '700', fontSize: '35px' }}>Your Skills,Your Story,Your Next <br />Job-All in one</h4>
          <Link to='/instruction'>
            <Button className='rounded shadow' variant="contained" style={{ backgroundColor: 'blue' }}>Make Your Resume</Button>
          </Link>

        </div>

      </div>
      <div className='container-fluid p-5'>
        <h1 className='text-center fw-bold'>Tools</h1>

        <Row className='container-fulid'>
          <Col  sm={12} md={6}>
            <h2 className='fw-bold mt-3 text-center'>Resume</h2>
            <p className='fw-bold' style={{ textAlign: 'justify' }}> Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque tenetur aspernatur quis pariatur aperiam beatae vero culpa, numquam necessitatibus possimus iure a nesciunt rerum. Optio autem quis maiores architecto obcaecati! </p>
            <h2 className='fw-bold mt-3 text-center'>  Cover Letter</h2>
            <p className='fw-bold' style={{ textAlign: 'justify' }}>  Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque tenetur aspernatur quis pariatur aperiam beatae vero culpa, numquam necessitatibus possimus iure a nesciunt rerum. Optio autem quis maiores architecto obcaecati!
            </p>
            <h2 className='fw-bold mt-3 text-center'> Jobs </h2>
            <p className='fw-bold' style={{ textAlign: 'justify' }}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque tenetur aspernatur quis pariatur aperiam beatae vero culpa, numquam necessitatibus possimus iure a nesciunt rerum. Optio autem quis maiores architecto obcaecati!
            </p>
            <h2 className='fw-bold mt-3 text-center'>
              Applicatiion
            </h2>
            <p className='fw-bold' style={{ textAlign: 'justify' }}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque tenetur aspernatur quis pariatur aperiam beatae vero culpa, numquam necessitatibus possimus iure a nesciunt rerum. Optio autem quis maiores architecto obcaecati!
            </p>
          </Col>
          <Col sm={12} md={6} className='d-flex justify-content-center'> <img src="https://cdn-images.zety.com/images/zety/landings/builder/in/resume-builder-template@3x.png" alt="resume" style={{ width: '500px' }} /> </Col>
        </Row>

      </div>
      <div className='container-fluid' style={backgroundSec} >

      </div>
      <div className='container-fluid p-5'>
        <h1 className='text-center fw-bold'>Testimony</h1>
        <Row>
          <Col sm={12} md={6}>
          <h2 className='fw-bold '>Trusted By Proffessional Worldwide</h2>
          <p className='fw-bold' style={{textAlign:'justify'}}>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Recusandae, sint maiores! Eligendi, quisquam recusandae iusto quas dolorum aliquid alias culpa inventore quaerat! Iste amet rem saepe ipsam voluptatibus accusantium impedit?
          </p>
          <p className='fw-bold' style={{textAlign:'justify'}}>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quia totam quo ratione similique quisquam distinctio, nam magni, doloribus repellendus deserunt assumenda? Adipisci modi perferendis dolor, dicta illo eligendi commodi vel! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Velit hic consequatur nobis molestiae voluptate quisquam eius beatae, ad ipsum! Quasi at illum amet. Sunt consequatur esse, mollitia magni perspiciatis voluptatem!
          </p>
          <p className='fw-bold' style={{textAlign:'justify'}}>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Totam reprehenderit quam voluptates ad exercitationem reiciendis provident eligendi velit non, dicta vero at necessitatibus esse unde, ullam cupiditate repellat repudiandae enim?
          </p>
          </Col>
          <Col sm={12} md={6}>
          <div className='d-flex justify-content-center'>
            <img style={{width:'500px'}} src={tesImg} alt="" />

          </div>
          </Col>
        </Row>

      </div>

    </div>
  )
}

export default LandingPages