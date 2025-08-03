import React from 'react'
import './Edu.css'
import  Edu_data from './EduData'
export const Edu = () => {
  return (
    <div className='edu' id='education' >
     <div className='edu-title'>
       <h1>Education</h1>
     </div>
     <div className='edu-container'>
         {Edu_data.map((edu,index)=>{
            return <div key={index} className='edu-format'>
               <h4>{edu.e_no}</h4>
               <h3>{edu.e_type}</h3>
               <p>{edu.e_name}</p>
               <p>{edu.e_mark}</p>
            </div>
         })}
     </div>
    </div>
  )
}
