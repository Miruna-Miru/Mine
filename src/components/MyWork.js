import React from 'react';
import './MyWork.css';
import my_data from './MyWorkData';

export const MyWork = () => {
  return (
    <div className='mywork' id='projects'>
      <h1>My Projects</h1>
      <div className='mywork-container'>
        {my_data.map((work, index) => (
          <div key={index} className='mywork-card'>
            <img src={work.w_img} alt={work.w_name} />
            <div className='mywork-overlay'>
              <h2>{work.w_name}</h2>
              <p>{work.w_descp || 'Project Description goes here.'}</p>
              {work.w_link && (
                <a
                  href={work.w_link}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='view-button'
                >
                  View
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
