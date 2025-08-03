import React from 'react';
import './Navbar.css';

export const Navbar = () => {
  return (
    <div className='navbar'>
      <div className='nav-name'>Mirunalini</div>
      <ul className='nav-menu'>
        <li><a href="#about">About me</a></li>
        <li><a href="#education">Education</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Connect with me</a></li>
      </ul>
    </div>
  );
};
