import * as React from 'react';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Container } from '@mui/material'; // Import Container for centralizing content
import { BiTab } from 'react-icons/bi';
import { useState } from 'react';
import { addResumeApi, fetchResumeid } from '../Servieses/Allapis';
import Swal from 'sweetalert2'


const steps = ['Basic information', 'Contact Details', 'Education Details', 'work experiance', 'skills & cetificates ', 'Review & submit'];
const skillSuggestion = ['React.js', 'Bootstrap', 'Next.JS', 'Node.js', 'Tailwind', 'MongoDB', 'Express', 'HTML', 'CSS']

const Steps = ({ userInput, setUserInput ,setFinish,setResumeId}) => {


    const [activeStep, setActiveStep] = React.useState(0);
    const [skipped, setSkipped] = React.useState(new Set());

    console.log(userInput);

    const skillinput = React.useRef()
    const addskills = (inputval) => {
        if (inputval) {
            // if the value already in the array it say the skill already exist
            if (userInput.skills.includes(inputval)) {
                alert("The Skill Already Exist")

            }
            else {
                // otherwist it'll add the value in it
                console.log(inputval);
                setUserInput({ ...userInput, skills: [...userInput.skills, inputval] })
                // after the value added we have to show the input item empty
                skillinput.current.value = ""

            }
        }

    }
    const removeSkill = (val) => {
        //  to remove the items we have to do first show the all element in the skill array using 
        // setuserinput spred the skill and filter it 
        // filter only show the true values 
        // so we said if the value not eqaul to the item it become false 
        // so in the filtered array the value will not show
        setUserInput({ ...userInput, skills: userInput.skills.filter(item => item != val) })
    }
    const handleAddResume = async () => {
        const { fullname, jobtitle, location } = userInput.personaldata
        if (fullname && jobtitle && location) {
            try {
                const res = await addResumeApi(userInput)
                console.log(res);
                if (res.status === 201) {
                    const id=res?.data.id
                    
                    setResumeId(id)
                    const saved= await fetchResumeid(id)
                    setUserInput(saved.data)
                    setFinish(true)
                    Swal.fire({
                        title: 'success!!',
                        text: 'Resume Genarated Successfully',
                        icon: 'success',
                        confirmButtonText: 'Done'
                    })

                }
                else {
                    Swal.fire({
                        title: 'Error!',
                        text: 'Resume Genarated Failed!!',
                        icon: 'error',
                        confirmButtonText: 'Ok'
                    })
                }
            } catch (err) {
                console.log(err);
                Swal.fire({
                    icon: "error",
                    title: "Oops...",
                    text: "Something went wrong!",
                    footer: '<a href="#">Why do I have this issue?</a>'
                });
            }
        }
        else {
            Swal.fire({
                title: "Input Data Is Missing!!!",
                text: "Complete The Data!!!",
                icon: "warning!"
            });
        }

    }


    const isStepOptional = (step) => {
        // Since Contact Details (index 1) is Optional in your original code, we keep it.
        return step === 1;
    };

    const isStepSkipped = (step) => {
        return skipped.has(step);
    };

    const handleNext = () => {
        let newSkipped = skipped;
        if (isStepSkipped(activeStep)) {
            newSkipped = new Set(newSkipped.values());
            newSkipped.delete(activeStep);
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped(newSkipped);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    const handleSkip = () => {
        if (!isStepOptional(activeStep)) {
            throw new Error("You can't skip a step that isn't optional.");
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped((prevSkipped) => {
            const newSkipped = new Set(prevSkipped.values());
            newSkipped.add(activeStep);
            return newSkipped;
        });
    };
    const initialisedata = {
        personaldata: {
            fullname: "",
            jobtitle: "",
            location: ""
        },
        contactdata: {
            email: "",
            phone: "",
            github: "",
            linkedin: "",
            portfolio: ""
        },
        educationaldata: {
            collagename: "",
            coursename: "",
            university: "",
            passoutyear: ""
        },
        proffessionaldata: {
            jobrole: "",
            company: "",
            joblocation: "",
            duration: ""
        },
        skills: [],
        summary: ""

    }
    const handleReset = () => {
        setActiveStep(0);
        setUserInput(initialisedata)


    };







    // Responsive styles for the input container
    const inputContainerStyle = {
        display: 'flex',
        flexDirection: 'column',
        // Max width for better form presentation on large screens
        maxWidth: { xs: '100%', sm: '80%', md: '600px' },
        margin: '0 auto', // Center the form on larger screens
        gap: 3, // Spacing between TextFields
        py: 3, // Vertical padding
    };
    
    const inputStepForm = (step) => {
        switch (step) {
            case 0:
                return (
                    <Box sx={inputContainerStyle}>
                        {/* Title kept here for this specific step's content */}
                        <Typography variant="h5" component="h3">Personal Details</Typography>
                        <TextField value={userInput?.personaldata?.fullname} onChange={(e) => setUserInput({ ...userInput, personaldata: { ...userInput.personaldata, fullname: e.target.value } })} id="full-name" label="Full Name" variant="standard" fullWidth />
                        <TextField value={userInput?.personaldata?.jobtitle} onChange={(e) => setUserInput({ ...userInput, personaldata: { ...userInput.personaldata, jobtitle: e.target.value } })} id="job-title" label="Job Title" variant="standard" fullWidth />
                        <TextField value={userInput?.personaldata?.location} onChange={(e) => setUserInput({ ...userInput, personaldata: { ...userInput.personaldata, location: e.target.value } })} id="location" label="Location" variant="standard" fullWidth />
                    </Box>
                )
            case 1:
                return (
                    <Box sx={inputContainerStyle}>
                        {/* Title kept here for this specific step's content */}
                        <Typography variant="h5" component="h3">Contact Details</Typography>
                        <TextField value={userInput?.contactdata?.email} onChange={(e) => setUserInput({ ...userInput, contactdata: { ...userInput.contactdata, email: e.target.value } })} id="email" label="Email" variant="standard" fullWidth />
                        <TextField value={userInput?.contactdata?.phone} onChange={(e) => setUserInput({ ...userInput, contactdata: { ...userInput.contactdata, phone: e.target.value } })} id="phone-number" label="Phone Number" variant="standard" fullWidth />
                        <TextField value={userInput?.contactdata?.github} onChange={(e) => setUserInput({ ...userInput, contactdata: { ...userInput.contactdata, github: e.target.value } })} id="github" label="GitHub Profile Link" variant="standard" fullWidth />
                        <TextField value={userInput?.contactdata?.linkedin} onChange={(e) => setUserInput({ ...userInput, contactdata: { ...userInput.contactdata, linkedin: e.target.value } })} id="linkedin" label="Linkedin Profile Link" variant="standard" fullWidth />
                        <TextField value={userInput?.contactdata?.portfolio} onChange={(e) => setUserInput({ ...userInput, contactdata: { ...userInput.contactdata, portfolio: e.target.value } })} id="portfolio" label="Portfolio Profile Link" variant="standard" fullWidth />
                    </Box>
                )
            case 2:
                return (
                    <Box sx={inputContainerStyle}>
                        <Typography variant="h5" component="h3">Education Details</Typography>
                        <TextField value={userInput?.educationaldata?.collagename} onChange={(e) => setUserInput({ ...userInput, educationaldata: { ...userInput.educationaldata, collagename: e.target.value } })} id="collage-name" label="College Name" variant="standard" fullWidth />
                        <TextField value={userInput?.educationaldata?.coursename} onChange={(e) => setUserInput({ ...userInput, educationaldata: { ...userInput.educationaldata, coursename: e.target.value } })} id="coursename" label="coursename" variant="standard" fullWidth />
                        <TextField value={userInput?.educationaldata?.university} onChange={(e) => setUserInput({ ...userInput, educationaldata: { ...userInput.educationaldata, university: e.target.value } })} id="university" label="University" variant="standard" fullWidth />
                        <TextField value={userInput?.educationaldata?.passoutyear} onChange={(e) => setUserInput({ ...userInput, educationaldata: { ...userInput.educationaldata, passoutyear: e.target.value } })} id="year-of-passout" label="Year Of Passout" variant="standard" fullWidth />
                    </Box>
                )
            case 3:
                return (
                    <Box sx={inputContainerStyle}>
                        <Typography variant="h5" component="h3">Professional Details</Typography>
                        <TextField value={userInput?.proffessionaldata?.jobrole} onChange={(e) => setUserInput({ ...userInput, proffessionaldata: { ...userInput.proffessionaldata, jobrole: e.target.value } })} id="job-internship" label="Job or Internship" variant="standard" fullWidth />
                        <TextField value={userInput?.proffessionaldata?.company} onChange={(e) => setUserInput({ ...userInput, proffessionaldata: { ...userInput.proffessionaldata, company: e.target.value } })} id="company-name" label="Company Name" variant="standard" fullWidth />
                        <TextField value={userInput?.proffessionaldata?.joblocation} onChange={(e) => setUserInput({ ...userInput, proffessionaldata: { ...userInput.proffessionaldata, joblocation: e.target.value } })} id="work-location" label="Location" variant="standard" fullWidth />
                        <TextField value={userInput?.proffessionaldata?.duration} onChange={(e) => setUserInput({ ...userInput, proffessionaldata: { ...userInput.proffessionaldata, duration: e.target.value } })} id="duration" label="Duration" variant="standard" fullWidth />
                    </Box>
                )
            case 4:
                return (
                    <Box sx={inputContainerStyle}>
                        <Typography variant="h5" component="h3">Skills</Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <input type="text" name='skills' id='sk2' ref={skillinput} className='form-control w-75' />
                            <Button
                                onClick={() => addskills(skillinput.current.value)}
                                variant="contained"
                                sx={{
                                    mt: 1,
                                    backgroundColor: 'darkblue',
                                    width: { xs: '100%', sm: '150px' }
                                }}
                            >
                                ADD
                            </Button>
                            <h4 className='mt-2'>Suggestions</h4>
                            <div className='d-flex justify-content-start flex-wrap gap-2'>
                                {
                                    skillSuggestion.map((val) => (
                                        <Button onClick={() => addskills(val)} className='rounded shadow' variant="contained" color="primary">
                                            {val}
                                        </Button>
                                    ))
                                }


                            </div>
                            <h4 className='mt-3'>Added Skills :</h4>
                            <div className='d-flex flex-wrap'>

                                {
                                    userInput.skills.length > 0 ?
                                        <div className="d-flex flex-wrap justify-content-start gap-1">
                                            {
                                                userInput.skills.map(item => (
                                                    <div className="btn btn-primary me-1">{item}<button onClick={() => removeSkill(item)} className="btn btn-close"></button></div>
                                                ))

                                            }
                                        </div>
                                        :
                                        <h6>Nill</h6>
                                }
                            </div>


                        </Box>
                    </Box>
                )
            case 5:
                return (
                    <Box sx={inputContainerStyle}>
                        <Typography variant="h5" component="h3">Professional Summary</Typography>
                        <TextField
                            value={userInput?.summary}
                            onChange={(e) => setUserInput({ ...userInput, summary: e.target.value })}
                            multiline
                            rows={5}
                            id="standard-summery"
                            label="Write A Short Summary Of Yourself"
                            variant="outlined"
                            fullWidth
                        />
                    </Box>
                )
            default:
                return null;
        }

    }

    return (
        <Container maxWidth="lg" sx={{ mt: 3, mb: 5 }}>
            <Stepper activeStep={activeStep} alternativeLabel sx={{ overflowX: 'auto', pb: 2 }}>
                {steps.map((label, index) => {
                    const stepProps = {};
                    const labelProps = {};
                    if (isStepOptional(index)) {
                        labelProps.optional = (
                            <Typography variant="caption">Optional</Typography>
                        );
                    }
                    if (isStepSkipped(index)) {
                        stepProps.completed = false;
                    }
                    return (
                        <Step key={label} {...stepProps}>
                            <StepLabel {...labelProps}>{label}</StepLabel>
                        </Step>
                    );
                })}
            </Stepper>
            {activeStep === steps.length ? (
                <Box sx={{ mt: 2, p: 3, textAlign: 'center' }}>
                    <Typography variant="h5" gutterBottom>
                        All steps completed - you're finished!
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', pt: 2 }}>
                        <Button onClick={handleReset} variant="contained">Reset</Button>
                    </Box>
                </Box>
            ) : (
                <React.Fragment>

                    {/* Form based on each step, centered with max-width applied in inputStepForm */}
                    <Box>
                        {inputStepForm(activeStep)}
                    </Box>

                    {/* Navigation Buttons */}
                    <Box sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        pt: 2,
                        // Center navigation buttons in the container
                        maxWidth: { xs: '100%', sm: '80%', md: '600px' },
                        margin: '0 auto'
                    }}>
                        <Button
                            color="inherit"
                            disabled={activeStep === 0}
                            onClick={handleBack}
                            sx={{ mr: 1 }}
                        >
                            Back
                        </Button>
                        <Box sx={{ flex: '1 1 auto' }} />
                        {isStepOptional(activeStep) && (
                            <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                                Skip
                            </Button>
                        )}
                        {activeStep === steps.length - 1 ?
                            <Button onClick={handleAddResume} variant="contained">
                                Finish
                            </Button>
                            :
                            <Button onClick={handleNext} variant="contained">
                                Next
                            </Button>
                        }



                    </Box>
                </React.Fragment>
            )}
        </Container>
    )
}

export default Steps