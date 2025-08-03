import React from 'react';
import './AboutMe.css';
import miru from '../assets/miru.jpg';
import resume from '../assets/Mirunalini_resume.pdf';

export const AboutMe = () => {
  return (
    <div className='about' data-aos="fade-up">
      <div className='about-image-wrapper'>
        <img src={miru} alt="Mirunalini" />
      </div>
      <h1>Hey People!, I'm <span>  Mirunalini M</span></h1>
      <p>An enthusiastic individual with a high sense of optimism and a deep commitment to ethical values.</p>
      <div className='about-action'>
        <a
          href={resume}
          target="_blank"
          rel="noopener noreferrer"
          className='about-resume'
        >
          My resume
        </a>
      </div>
    </div>
  );
};
