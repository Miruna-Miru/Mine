import React from 'react';
import './Contact.css';
import contactData from './ContactData';

export const Contact = () => {
  return (
    <div className='contact' id='contact' >
      <h1 className='contact-title'>Get in touch</h1>

      <div className='contact-section'>
        <div className='contact-left'>
          <h3 className='gradient-text'>Let's talk</h3>

          <div className='contact-icons'>
            {contactData.map((item) => (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                title={item.name}
              >
                <img src={item.icon} alt={item.name} />
              </a>
            ))}
          </div>

          {/* Display email below icons if needed */}
          {contactData.find((item) => item.name === 'Email')?.display && (
            <p>{contactData.find((item) => item.name === 'Email').display}</p>
          )}
        </div>
      </div>
    </div>
  );
};
