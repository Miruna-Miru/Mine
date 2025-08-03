import React from 'react'
import './Descp.css'
import miru3 from '../assets/miru3.jpg'
export const Descp = () => {
    return (
        <div className='descp' id='about' >
            <div className='about-title'><h1>About me</h1></div>
            <div className='about-sections'>
                <div className='about-left'>
                    <img src={miru3} alt='miru' />

                </div>
                <div className='about-right'>
                    <div className='about-para'>
                        <p>Eager to join a collaborative team environment, dedicated to both personal growth and organizational prosperity. I am ready to embark on a journey of exploration, growth, and innovation.

                        </p>
                        <p className='quo'>If you think you can, you can. Faith is all that matters</p>
                    </div>

                </div>

            </div>
        </div>
    )
}
