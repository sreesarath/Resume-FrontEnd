import React from 'react'
import { Link } from 'react-router-dom'
import Box from '@mui/material/Box';
import { FaArrowLeft } from "react-icons/fa";
import { MdDeleteSweep } from "react-icons/md";
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { deletehist, getAllHistApi } from '../Servieses/Allapis';
import { useState } from 'react';
import { useEffect } from 'react';

function History() {
  const [historyData,setHistoryData]=useState([])
  const [deletestatus,setdeletestatus]=useState(null)
  useEffect(()=>{
    getData()
  },[deletestatus])

  const getData=async ()=>{
    try {
      const res=await getAllHistApi()
      console.log(res);
      setHistoryData(res.data)
      
    } catch (error) {
      console.log(error);
      
    }
  }
  const handledelete=async(id)=>{
    try {
      const res=await deletehist(id)
      console.log(res);
      setdeletestatus(res)
      
    } catch (error) {
      console.log(error);
      
    }
  }

  return (
<>
 <div className='container-fluid p-3'>
      <h1 className='text-center fw-bold mt-5 mb-5'>Resume Downloaded History</h1>
      <Link className='d-flex justify-content-end' style={{textDecoration:'none',color:'black'}} to={'/'}>
      <FaArrowLeft style={{fontSize:'25px'}} />Back
      </Link>

      {
        historyData.length>0?
        <div className='row container-fluid'>
       <div className="row">
  {historyData.map((val, index) => (
    <div key={index} className="col-md-4 mb-4">
      <Box className="border shadow rounded" sx={{ p: 2 }}>
        <div className="d-flex justify-content-between align-items-center">
          <h6 className="fw-bold text-center">
            Reviewed at <br /> {val.timestamp}
          </h6>
          <button onClick={()=>handledelete(val.id)} className="btn text-danger fs-3">
            <MdDeleteSweep />
          </button>
        </div>

        <img
          src={val.imgUrl}
          alt="resume"
          width="100%"
          className="rounded mt-2"
        />
      </Box>
    </div>
  ))}
</div>

      </div>
      :
       <h2 className="text-center text-danger">
            No history available!
          </h2>
      }



    </div>
</>
   
  )
}

export default History