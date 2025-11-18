import React, { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import { deleteResume, editResume, getResume } from '../services/allApi'
import Preview from '../components/Preview'
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { TextField } from '@mui/material';



const History = () => {
  const [data,setData] = useState([])
    const[inputValue,setInputValue]=useState('');
  const[editData,setEditData]=useState({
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

  })


 const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 800,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

useEffect(()=>{
  getAllResume()
},[])

const getAllResume=async () => {
  try {
    let apiResponse = await getResume()
    if(apiResponse.status==200){
      setData(apiResponse.data)
    }else{
        Swal.fire({
          title:"Error",
          text:'Error Occured while Calling Api',
          icon:'error'
        })
    }

  } catch (error) {
    console.error(error)
  }
}

const onDeleteClick=async (id) => {
  let apiResponse=await deleteResume(id)
  if(apiResponse.status==200){
    Swal.fire({
          title:"Success",
          text:'Successfully Deleted',
          icon:'success'
        })
        getAllResume()

  }else{
     Swal.fire({
          title:"Error",
          text:'Error Occured while Deleting',
          icon:'error'
        })
  }
}
const addSkill=(skill)=>{
if(editData.skills.includes(skill)){
  alert("skill is already added")
}else{
  setEditData({...editData,skills:[...editData.skills,skill]})
  setInputValue("")
}
}

const onEditBtnClick=async () => {
  let apiResponse=await editResume(editData.id,editData)
  if(apiResponse.status==200){
     Swal.fire({
          title:"Success",
          text:'Successfully Edited',
          icon:'success'
        })
        getAllResume()
        setOpen(false)
  }else{
     Swal.fire({
          title:"Error",
          text:'Error Occured while Editing',
          icon:'error'
        })
        setOpen(false)
  }
}


  return (
    <div className='container'>
      {
        data.length>0? <div className='row'>
          {
            data?.map((eachResume)=>(
              <div className='col-6'>
                <div className='d-flex justify-content-around pt-3'>
                  <button  onClick={()=>{
                     setEditData(eachResume)
                    handleOpen()
                  }} className='btn btn-warning'><CiEdit /></button>
                  <button onClick={()=>onDeleteClick(eachResume.id)} className='btn btn-danger'><MdDelete /></button>
                </div>
                <Preview resumeData={eachResume} />
              </div>
            ))
          }
        </div>:<h1 className='text-center'>No Resume Added</h1>
      }
       <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
       <Box sx={{ ...style }}>
         <div className='row' >
        <div className='col-6'>
        <TextField onChange={(e)=>setEditData({...editData,fullname:e.target.value})} value={editData.fullname} className='w-100' id="standard-basic" label="fulname" variant="standard" />
        <TextField onChange={(e)=>setEditData({...editData,jobTitle:e.target.value})} value={editData.jobTitle}  className='w-100' id="standard-basic" label="job title" variant="standard" />
        <TextField onChange={(e)=>setEditData({...editData,location:e.target.value})} value={editData.location}  className='w-100' id="standard-basic" label="location" variant="standard" />
        <TextField onChange={(e)=>setEditData({...editData,email:e.target.value})} value={editData.email} className='w-100' id="standard-basic" label="email" variant="standard" />
        <TextField onChange={(e)=>setEditData({...editData,phoneNumber:e.target.value})} value={editData.phoneNumber}  className='w-100' id="standard-basic" label="phone number" variant="standard" />
        <TextField onChange={(e)=>setEditData({...editData,gitLink:e.target.value})} value={editData.gitLink}  className='w-100' id="standard-basic" label="git hub" variant="standard" />
        <TextField onChange={(e)=>setEditData({...editData,linkedinLink:e.target.value})} value={editData.linkedinLink}  className='w-100' id="standard-basic" label="linkdn" variant="standard" />
        <TextField onChange={(e)=>setEditData({...editData,portfolioLink:e.target.value})} value={editData.portfolioLink}  className='w-100' id="standard-basic" label="portfolio" variant="standard" />
        <TextField onChange={(e)=>setEditData({...editData,courseName:e.target.value})} value={editData.courseName}  className='w-100' id="standard-basic" label="course name" variant="standard" />
        </div>
        <div className='col-6'>
          <TextField onChange={(e)=>setEditData({...editData,collegeName:e.target.value})} value={editData.collegeName}  className='w-100' id="standard-basic" label="College Name" variant="standard" />
        <TextField onChange={(e)=>setEditData({...editData,university:e.target.value})} value={editData.university} className='w-100' id="standard-basic" label="University" variant="standard" />
        <TextField onChange={(e)=>setEditData({...editData,yop:e.target.value})} value={editData.yop} className='w-100' id="standard-basic" label="Year of passout" variant="standard" />
        <TextField onChange={(e)=>setEditData({...editData,joborInternship:e.target.value})} value={editData.joborInternship} className='w-100' id="standard-basic" label="Job or iternship" variant="standard" />
        <TextField onChange={(e)=>setEditData({...editData,companyName:e.target.value})} value={editData.companyName} className='w-100' id="standard-basic" label="Company Name" variant="standard" />
        <TextField onChange={(e)=>setEditData({...editData,duration:e.target.value})} value={editData.duration} className='w-100' id="standard-basic" label="Duration" variant="standard" />
        <TextField  onChange={(e)=>setEditData({...editData,summary:e.target.value})} value={editData.summary} className='w-100'id="standard-basic" label="Summary" variant="standard" />
         <Typography variant="h4">Skills</Typography>
            <TextField 
            onChange={(e)=>setInputValue(e.target.value)}
              id="skill"
              label="Skills"
              variant="standard"
              className="w-100"
              
            />

            <button onClick={()=>addSkill(inputValue)}
              className="mt-3 btn btn-outline-primary"
              
            >
              Add
            </button>
                <Typography  variant="h6" className='mt-2'>Added Skills:</Typography>
             {
              editData?.skills.map((eachSkill)=>(
                <button className='btn btn-outline-primary'>{eachSkill}</button>
               ))
             }

          
       
        {/* <TextField id="Skills" label="cource name" variant="standard" /> */}
        </div>
         </div>
          <Button  className='btn btn-warning' onClick={onEditBtnClick}>Edit</Button>
        </Box>
      </Modal>

    </div>
  )
}

export default History