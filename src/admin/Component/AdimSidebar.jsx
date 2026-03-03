import { faHome } from '@fortawesome/free-regular-svg-icons'
import { faBook, faGauge, faSuitcase } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link } from 'react-router-dom'

const AdimSidebar = () => {
  return (
    <>
        <div className='bg-amber-800 p-4 h-lvh'>
            <h1 className='text-3xl text-center text-white font-bold'>Adimn DashBoard<FontAwesomeIcon icon={faGauge}/> </h1>
            <hr />
            <ul className='text-center text-white m-5 '>
                <li className='m-10'><Link to={'/admin'}>Admin Home<FontAwesomeIcon icon={faHome}/></Link></li>
                <li className='m-10'><Link to={'/admin-books'}>Admin Book/User<FontAwesomeIcon icon={faBook}/></Link></li>
                <li className='m-10'><Link to={'/admin'}>Admin Careers<FontAwesomeIcon icon={faSuitcase}/></Link></li>
                <li className='m-10'><Link to={'/admin-setting'}>Admin setting </Link> </li>
            </ul>
        </div>
    </>
  )
}

export default AdimSidebar
