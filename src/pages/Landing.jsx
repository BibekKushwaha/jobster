import React from 'react';
import Logo from '../components/Logo';
import main from "../assets/images/main.svg";
import Wrapper from '../assets/wrappers/LandingPage';
import { Link } from 'react-router-dom';

function Landing() {
  return (
    <Wrapper>
      <nav>
        <Logo/>
      </nav>
      <div className='container page'>
        {/* info */}
        <div className='info'>
          <h1>
            Find your <span>Dream</span> job
          </h1>
          <p>Welcome to [JobSite Name] - Your Gateway to Career Opportunities!

              At Jobster, we connect job seekers with top employers to help you find your next career opportunity. Whether you're just starting out, looking for a career change, or aiming to take the next step in your professional journey, we have a wide range of job listings across various industries. Our platform offers easy job search features, personalized recommendations, and tools to help you build a standout profile.</p>
          <Link to='/register' className='btn btn-hero'>Login/Register</Link>
        </div>
        <img src={main} alt='job hunt' className='img main-img' />
      </div>
    </Wrapper>
  )
}

export default Landing