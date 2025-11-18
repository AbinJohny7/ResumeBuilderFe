import React from "react";
import Paper from "@mui/material/Paper";
import { Button, Typography } from "@mui/material";
import Divider from "@mui/material/Divider";
import { FaFileDownload } from "react-icons/fa";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";



const Preview = ({resumeData}) => {
  console.log(resumeData);

  const onDownloadClick=async () => {
    let paperElement=document.getElementById('paper')
    let paperCanvas =  await html2canvas(paperElement,{scale})
    let imgUrl = paperCanvas.toDataURL('image/png')
    let pdf=new jsPDF('p','mm','a4')
    let pdfWidth= pdf.internal.pageSize.getWidth()
    let pdfHeight=(pdfWidth * paperCanvas.height)/paperCanvas.width
    pdf.addImage(imgUrl,'png',0,0,pdfWidth,pdfHeight)
    pdf.save('resume.pdf')
  }

  return (
    <div>
      <div className="text-end mb-2">
        <button onClick={ onDownloadClick} className="btn btn-outline-primary">
          <FaFileDownload />
        </button>
      </div>
     <Paper id="paper" className="p-5" elevation={6}>
  <Typography variant="h5" className="text-center ">
    { /* ?.validation (optional chaining operator)*/ }
    {resumeData?.fullname}
  </Typography>
  <Typography color="primary" className="text-center ">
    {resumeData?.jobTitle}
  </Typography>
  <Typography className="text-center ">
    {resumeData?.phoneNumber} | {resumeData?.email} | {resumeData?.location}
  </Typography>
  <Typography className="text-center ">
    <a href={resumeData?.gitLink}>Github</a> |{" "}
    <a href={resumeData?.linkedinLink}>Linkedin</a> |{" "}
    <a href={resumeData?.portfolioLink}>portfolio</a>
  </Typography>

  <Divider className="m-3">Summary</Divider>
  <Typography>{resumeData?.summary}</Typography>

  <Divider className="m-3">Education</Divider>
  <Typography className="text-center">
    {resumeData?.collegeName} | {resumeData?.university} | {resumeData?.yop}
  </Typography>

  <Divider className="m-3">Professional Experience</Divider>
  <Typography className="text-center">
    {resumeData?.companyName} | {resumeData?.companyLocation} |{" "}
    {resumeData?.duration}
  </Typography>

  <Typography>
        <Divider className="m-3">Skills</Divider>{
          resumeData?.skills.length>0?
          <div className="d-flex gap-2">{resumeData?.skills?.map((eachSkills)=>(
           <Button variant="outlined">
            {eachSkills}
           </Button>
          ))}</div>:""
      
        }
  </Typography>
</Paper>

    </div>
  );
};

export default Preview;
