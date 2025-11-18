import React from 'react';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';


const Home = () => {
  return (
  <>
    <section
      id="bg"
      className="container-fluid d-flex justify-content-center align-items-center text-center"
      style={{
        height:"450px",
       backgroundImage: "url('/local-seo-for-bookeepers-1.png')",
        backgroundSize: "cover",
        backgroundPosition: "top",
        backgroundAttachment: "fixed",
        padding: "20px",
       
      }}
    >
      <div className="row w-100 justify-content-center ">
        <div style={{backgroundColor:"#faebd74a"}} className="col-10 col-sm-8 col-md-6 col-lg-4   border rounded shadow-sm p-5 mt-5">
          <h3 className="text-dark  ">Designed to get hired.</h3>
          <h4 className="mt-2 text-dark">
            Your skills, your story, your next job — all in one.
          </h4>
          <Link to={'/resumeGenerator'} >
          <Button
            className="mt-3 "
            style={{ backgroundColor: "#350463" }}
            variant="contained"
          >
            Make Your Resume
          </Button>
          </Link>
        </div>
      </div>
    </section>
    <section className='p-5'>
      <h3 className='text-center'>Tools</h3>
      <div className='row'>
        <div className='col-12 col-md-6 p-5'>
          <h4>Resume</h4>
          <p>Create unlimited new resumes and easily edit them afterwards.</p>
          <h4>Cover Letters</h4>
          <p>Easily write professional cover letters.</p>
          <h4>Jobs</h4>
          <p>Automatically receive new and relevant job postings.</p>
          <h4>Applications</h4>
          <p>Effortlessly manage and track your job applications in an organized manner.</p>
        </div>
        <div className='col-12 col-md-6'>
         <img className='w-75' src="./public/resume-builder-jumbotron-image@3x.png" alt="" />

        </div>
      </div>
    </section>
    <section
    id='bg2' style={{
      height:"500px",
      backgroundImage:"url(./public/ph_gs_ma_01.jpg)",
      backgroundSize:"Cover",
      backgroundAttachment:"fixed",
      backgroundPosition:"top"

    }}>
    </section>
    <section >
    <div className='row p-5'>
    <h3 className='text-center my-3'>Testimony</h3>
    <div className='col-12 col-md-6'>
      <h4>Trusted by professionals worldwide.</h4>
      <p>At LiveCareer, we don't just help you create résumés — we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.</p>
      <p>In fact, users who used LiveCareer reported getting hired an average of 48 days faster.</p>
      <p>Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.</p>
    </div>
    <div className='col-12 col-md-6'>
    <div className='row'>
      <div className='col-3'>
        <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" />
      </div>
      <div className='col-3'>
        <img src="	https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png" alt="" />
      </div>
      <div className='col-3'>
        <img src="	https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png" alt="" />
      </div>
      <div className='col-3'>
        <img src="	https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid3.png" alt="" />
      </div>
    </div>
    <div className='row my-3'>
      <div className='col-3'>
        <img src="	https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" />
      </div>
      <div className='col-3'>
        <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png" alt="" />
      </div>
      <div className='col-3'>
        <img src="	https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png" alt="" />
      </div>
      <div className='col-3'>
        <img src="	https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid3.png" alt="" />
      </div>
    </div>
    <div className='row'>
      <div className='col-3'>
    <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" />
      </div>
      <div className='col-3'>
      <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png" alt="" />
      </div>
    <div className='col-3'>
    <img src="	https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png" alt="" />
    </div>
    <div className='col-3'>
      <img src="	https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid3.png" alt="" />
    </div>
   
    </div>
     </div>
    </div>
    </section>
  </>
    

  );
};

export default Home;
