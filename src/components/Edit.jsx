import React, { useEffect } from 'react';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { FaEdit } from "react-icons/fa";
import { fetchResumeid,editresume } from '../Servieses/Allapis';
import Swal from 'sweetalert2'

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 500,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
};

const inputContainerStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: 2,
};

const skillSuggestion = ['React', 'JavaScript', 'HTML', 'CSS', 'Node.js'];

function Edit({resumeId,setEditData}) {
  const [open, setOpen] = React.useState(false);
  const [step, setStep] = React.useState(0);
   // State for the current skill input value
   const [currentSkill, setCurrentSkill] = React.useState("");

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

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  useEffect(()=>{
   
  getResumeData()
  },[])

  const getResumeData= async()=>{
   try{
     const res=await fetchResumeid(resumeId)
     console.log(res);
     
    if(res.status===200){
      setUserInput({...res.data})
    }
   }
   catch(err){
    console.log(err);
    
   }
  }

  const handleUpdate = async () => {
        try {
            const res = await editresume(resumeId, userInput);
            if (res.status === 200) {
              setEditData(res?.data)
                Swal.fire({
                    title: 'Success!',
                    text: 'Resume updated successfully',
                    icon: 'success',
                    confirmButtonText: 'ok'
                });
                handleClose();
            } else {
                Swal.fire({
                    title: 'Error!',
                    text: 'Update failed',
                    icon: 'error',
                    confirmButtonText: 'ok'
                });
            }
        } catch (err) {
            console.log(err);
             Swal.fire({
                    title: 'Error!',
                    text: 'Something went wrong',
                    icon: 'error',
                    confirmButtonText: 'ok'
                });
        }
    };

    const addSkill = () => {
        if (currentSkill && !userInput.skills.includes(currentSkill)) {
            setUserInput({ ...userInput, skills: [...userInput.skills, currentSkill] });
            setCurrentSkill("");
        }
    };

    const addSuggestedSkill = (skill) => {
        if (!userInput.skills.includes(skill)) {
            setUserInput({ ...userInput, skills: [...userInput.skills, skill] });
        }
    };

    const removeSkill = (skillToRemove) => {
        setUserInput({
            ...userInput,
            skills: userInput.skills.filter(skill => skill !== skillToRemove)
        });
    };


  const renderStepForm = () => {
    switch (step) {
      case 0:
        return (
          <Box sx={inputContainerStyle}>
            <Typography variant="h5">Personal Details</Typography>
             <TextField value={userInput?.personaldata?.fullname} onChange={(e)=>setUserInput({...userInput,personaldata:{...userInput.personaldata,fullname:e.target.value}})} id="full-name" label="Full Name" variant="standard" fullWidth />
                <TextField value={userInput?.personaldata?.jobtitle} onChange={(e)=>setUserInput({...userInput,personaldata:{...userInput.personaldata,jobtitle:e.target.value}})} id="job-title" label="Job Title" variant="standard" fullWidth />
                 <TextField value={userInput?.personaldata?.location} onChange={(e)=>setUserInput({...userInput,personaldata:{...userInput.personaldata,location:e.target.value}})} id="location" label="Location" variant="standard" fullWidth />
          </Box>
        );

      case 1:
        return (
          <Box sx={inputContainerStyle}>
            <Typography variant="h5">Contact Details</Typography>
            <TextField value={userInput?.contactdata?.email} onChange={(e)=>setUserInput({...userInput,contactdata:{...userInput.contactdata,email:e.target.value}})} id="email" label="Email" variant="standard" fullWidth />
             <TextField value={userInput?.contactdata?.phone} onChange={(e)=>setUserInput({...userInput,contactdata:{...userInput.contactdata,phone:e.target.value}})} id="phone-number" label="Phone Number" variant="standard" fullWidth />
             <TextField value={userInput?.contactdata?.github} onChange={(e)=>setUserInput({...userInput,contactdata:{...userInput.contactdata,github:e.target.value}})} id="github" label="GitHub Profile Link" variant="standard" fullWidth />
             <TextField value={userInput?.contactdata?.linkedin} onChange={(e)=>setUserInput({...userInput,contactdata:{...userInput.contactdata,linkedin:e.target.value}})} id="linkedin" label="Linkedin Profile Link" variant="standard" fullWidth />
             <TextField value={userInput?.contactdata?.portfolio} onChange={(e)=>setUserInput({...userInput,contactdata:{...userInput.contactdata,portfolio:e.target.value}})} id="portfolio" label="Portfolio Profile Link" variant="standard" fullWidth />
          </Box>
        );

      case 2:
        return (
          <Box sx={inputContainerStyle}>
             <Typography variant="h5">Education Details</Typography>
             <TextField value={userInput?.educationaldata?.collagename} onChange={(e)=>setUserInput({...userInput,educationaldata:{...userInput.educationaldata,collagename:e.target.value}})} id="collage-name" label="College Name" variant="standard" fullWidth />
             <TextField value={userInput?.educationaldata?.coursename} onChange={(e)=>setUserInput({...userInput,educationaldata:{...userInput.educationaldata,coursename:e.target.value}})} id="coursename" label="Course Name" variant="standard" fullWidth />
             <TextField value={userInput?.educationaldata?.university} onChange={(e)=>setUserInput({...userInput,educationaldata:{...userInput.educationaldata,university:e.target.value}})} id="university" label="University" variant="standard" fullWidth />
             <TextField value={userInput?.educationaldata?.passoutyear} onChange={(e)=>setUserInput({...userInput,educationaldata:{...userInput.educationaldata,passoutyear:e.target.value}})} id="year-of-passout" label="Year Of Passout" variant="standard" fullWidth />
          </Box>
        );

      case 3:
        return (
          <Box sx={inputContainerStyle}>
            <Typography variant="h5">Professional Details</Typography>
            <TextField value={userInput?.proffessionaldata?.jobrole} onChange={(e)=>setUserInput({...userInput,proffessionaldata:{...userInput.proffessionaldata,jobrole:e.target.value}})} id="job-internship" label="Job or Internship" variant="standard" fullWidth />
             <TextField value={userInput?.proffessionaldata?.company} onChange={(e)=>setUserInput({...userInput,proffessionaldata:{...userInput.proffessionaldata,company:e.target.value}})} id="company-name" label="Company Name" variant="standard" fullWidth />
             <TextField value={userInput?.proffessionaldata?.joblocation} onChange={(e)=>setUserInput({...userInput,proffessionaldata:{...userInput.proffessionaldata,joblocation:e.target.value}})} id="work-location" label="Location" variant="standard" fullWidth />
             <TextField value={userInput?.proffessionaldata?.duration} onChange={(e)=>setUserInput({...userInput,proffessionaldata:{...userInput.proffessionaldata,duration:e.target.value}})} id="duration" label="Duration" variant="standard" fullWidth />
          </Box>
        );

      case 4:
        return (
          <Box sx={inputContainerStyle}>
            <Typography variant="h5">Skills</Typography>
             <Box sx={{ display: 'flex', gap: 1 }}>
                        <TextField 
                            label="Add Skill" 
                            variant="outlined" 
                            fullWidth 
                            value={currentSkill}
                            onChange={(e) => setCurrentSkill(e.target.value)}
                        />
                        <Button variant="contained" onClick={addSkill}>Add</Button>
            </Box>

            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 2 }}>
                <Typography variant="subtitle2" sx={{ width: '100%' }}>Suggestions:</Typography>
              {skillSuggestion.map(skill => (
                <Button key={skill} variant="outlined" size="small" onClick={() => addSuggestedSkill(skill)}>
                  {skill}
                </Button>
              ))}
            </Box>

             <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 2 }}>
                 <Typography variant="subtitle2" sx={{ width: '100%' }}>Added Skills:</Typography>
                  {userInput.skills.map((skill, index) => (
                         <div key={index} className="badge bg-primary d-flex align-items-center gap-2 p-2" style={{color: 'white', borderRadius: '4px'}}>
                                        {skill}
                                        <div style={{cursor: 'pointer'}} onClick={() => removeSkill(skill)}>x</div>
                         </div>
                    ))}
             </Box>
          </Box>
        );

      case 5:
        return (
          <Box sx={inputContainerStyle}>
            <Typography variant="h5">Professional Summary</Typography>
             <TextField 
                                           value={userInput?.summary}
                                           onChange={(e)=>setUserInput({...userInput,summary:e.target.value})}
             multiline 
             rows={5} 
             id="standard-summery" 
             label="Write A Short Summary Of Yourself" 
             variant="outlined" 
             fullWidth 
             />
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <button onClick={handleOpen} className="btn text-primary fs-3">
        <FaEdit />
      </button>

      <Modal open={open} onClose={handleClose}>
        <Box sx={style}>
          {renderStepForm()}

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
            <Button disabled={step === 0} onClick={() => setStep(step - 1)}>
              Back
            </Button>

            <Button
  variant="contained"
  onClick={() => {
    if (step === 5) {
      handleUpdate();   // final submit / update
    } else {
      setStep(step + 1);
    }
  }}
>
  {step === 5 ? 'Update' : 'Next'}
</Button>
          </Box>
        </Box>
      </Modal>
    </>
  );
}

export default Edit;