import * as React from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import { addResume } from "../services/allApi";
import Swal from "sweetalert2";

const StepperComponents = ({ setResumeData, resumeData }) => {
  const steps = [
    "Basic Information",
    "Contact Details",
    "Education details",
    " Work Experience",
    "Skills & Certifications",
    "Review & Submit",
  ];
  const [activeStep, setActiveStep] = React.useState(0);
  const[inputValue,setInputValue]=React.useState('');

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };

const addSkill=(skill)=>{
if(resumeData.skills.includes(skill)){
  alert("skill is already added")
}else{
  setResumeData({...resumeData,skills:[...resumeData.skills,skill]})
  setInputValue("")
}
}

const createResume=async()=>{
  if(resumeData.fullName==""||resumeData.jobTitle==""||resumeData.location==""||resumeData.email==""||
    resumeData.phoneNumber==""||resumeData. gitLink==""||resumeData.linkedinLink==""||resumeData.portfolioLink==""||
    resumeData.courseName==""||resumeData.collegeName==""||resumeData.university==""||resumeData.yop==""||
    resumeData.joborInternship==""||resumeData.companyName==""||resumeData.companyLocation==""||
    resumeData.duration==""||resumeData.skills==[]||resumeData.summary==""
  ){
    Swal.fire({
  title: "error",
  text: "Please full the form!",
  icon: "error"
});
  }else{
   try{
     let apiResponse= await addResume(resumeData)
     if(apiResponse.status==201){
       Swal.fire({
  title: "sucess",
  text: "sucess fully saved",
  icon: "sucess"
});
     }
   }catch(error){
    Swal.fire({
  title: "error",
  text: "error occured while calling api",
  icon: "error"
});
   }
  }
}


  const displayform = (currentStep) => {
    switch (currentStep) {
      case 0:
        return (
          <>
            <Typography variant="h5">Personal Details</Typography>
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData,fullname: e.target.value })
              }
              className="w-100"
              id="full_name"
              label="Full Name"
              variant="standard"
              value={resumeData.fullname}
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData,jobTitle: e.target.value })
              }
              className="w-100"
              id="job_title"
              label="Job Title"
              variant="standard"
              value={resumeData.jobTitle}
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData,location: e.target.value })
              }
              className="w-100"
              id="location"
              label="Location"
              variant="standard"
              value={resumeData.location}
            />
          </>
        );
      case 1:
        return (
          <>
            <Typography variant="h5">Contact Details</Typography>
            <TextField
              // onChange={(e)=>setResumeData(e.target.value)}
              onChange={(e) =>
                setResumeData({ ...resumeData,email: e.target.value })
              }
              className="w-100"
              id="email"
              label="Email"
              variant="standard"
              value={resumeData.email}
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData,phoneNumber: e.target.value })
              }
              className="w-100"
              id="phno"
              label="Phone Number"
              variant="standard"
              value={resumeData.phoneNumber}
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData,gitLink: e.target.value })
              }
              className="w-100"
              id="gitLink"
              label="GitHub Profile Link"
              variant="standard"
              value={resumeData.gitLink}
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData,linkedinLink: e.target.value })
              }
              className="w-100"
              id="linkedinLink"
              label="Linkedin Profile Link "
              variant="standard"
              value={resumeData.linkedinLink}
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData,portfolioLink: e.target.value })
              }
              className="w-100"
              id="portfolio"
              label="Portfolio Link"
              variant="standard"
              value={resumeData.portfolioLink}
            />
          </>
        );
      case 2:
        return (
          <>
            <Typography variant="h5">Education Details</Typography>
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData,courseName: e.target.value })
              }
              className="w-100"
              id="Course"
              label="Course Name"
              variant="standard"
              value={resumeData.courseName}
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData,collegeName: e.target.value })
              }
              className="w-100"
              id="college"
              label="College Name"
              variant="standard"
              value={resumeData.collegeName}
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData,university: e.target.value })
              }
              className="w-100"
              id="University"
              label="University"
              variant="standard"
              value={resumeData.university}
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData,yop: e.target.value })
              }
              className="w-100"
              id="yop"
              label="Year of Passout"
              variant="standard"
              value={resumeData.yop}
            />
          </>
        );
      case 3:
        return (
          <>
            <Typography variant="h5">Professional Details</Typography>
            <TextField
              onChange={(e) =>
                setResumeData({
                  ...resumeData,
                  joborInternship: e.target.value,
                })
              }
              className="w-100"
              id="job"
              label="Job or Internship"
              variant="standard"
              value={resumeData.joborInternship}
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData,companyName: e.target.value })
              }
              className="w-100"
              id="company"
              label="Company Name"
              variant="standard"
              value={resumeData.companyName}
            />
            <TextField
              onChange={(e) =>
                setResumeData({
                  ...resumeData,
                  companyLocation: e.target.value,
                })
              }
              className="w-100"
              id="location"
              label="Location"
              variant="standard"
              value={resumeData.companyLocation}
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData,duration: e.target.value })
              }
              className="w-100"
              id="duration"
              label="Duration"
              variant="standard"
              value={resumeData.duration}
            />
          </>
        );
      case 4:
        return (
          <>
            <Typography variant="h5">Skills</Typography>
            <TextField
            onChange={(e)=>setInputValue(e.target.value)}
              className="w-100 mb-3"
              id="skill"
              label="Add skill"
              variant="standard"
             
            />
            <Button onClick={()=>addSkill(inputValue)} variant="contained">Add</Button>
            <Typography className="mt-3" variant="h6">
              Suggestions:
            </Typography>
            <Stack direction="row" spacing={2}>
              <Button onClick={()=> addSkill('react')} variant="outlined">React</Button>
              <Button onClick={()=> addSkill('express')}  variant="outlined">Express</Button>
              <Button onClick={()=> addSkill('node')}  variant="outlined">Node</Button>
              <Button onClick={()=> addSkill('mongo Db')}  variant="outlined">Mongo DB</Button>
              <Button onClick={()=> addSkill('javaScript')}  variant="outlined">JavaScript</Button>
            </Stack>
          </>
        );
      case 5:
        return (
          <>
            <Typography variant="h5">Professional Summary</Typography>
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData,summary: e.target.value })
              }
              className="w-100 mb-3"
              id="summary"
              label="write a short summary of yourself"
              rows={4}
              multiline
              variant="standard"
              value={resumeData.summary}
            />
          </>
        );
    }
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          return (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            <Box sx={{ flex: "1 1 auto" }} />
            <Button onClick={handleReset}>Reset</Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
          {displayform(activeStep)}

          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: "1 1 auto" }} />

         
              {activeStep === steps.length - 1 ? (
                <Button onClick={createResume}>Finish</Button>
              ) : (
                <Button onClick={handleNext}>Next</Button>
              )}
   
          </Box>
        </React.Fragment>
      )}
    </Box>
  );
};

export default StepperComponents;
