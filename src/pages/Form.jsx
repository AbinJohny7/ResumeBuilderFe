import React, { useState } from 'react'
import StepperComponents from '../components/StepperComponents'
import Preview from '../components/Preview'


const Form = () => {
const [resumeData,setResumeData] =useState(
  {
    fullname:"",
    jobTitle:"",
    location:"",
    email:"",
    phoneNumber:"",
    gitLink:"",
    linkedinLink:"",
    portfolioLink:"",
    courseName:"",
    collegeName:"",
    university:"",
    yop:"",
    joborInternship:"",
    companyName:"",
    companyLocation:"",
    duration:"",
    skills:[],
    summary:"",

  }
)

  return (
    <div className='row mt-5 mx-5'>
      <div className='col-md-6'>
     <StepperComponents setResumeData={setResumeData} resumeData={resumeData}/>
      </div>
      <div className='col-md-6'>
      <Preview resumeData={resumeData}/>
      </div>
    </div>
  )
}

export default Form