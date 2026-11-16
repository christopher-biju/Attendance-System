import { red } from '@mui/material/colors'
import React from 'react'
import { FaGithub, FaInstagram, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa'
import { LuFacebook } from 'react-icons/lu'
import { MdEmail } from 'react-icons/md'

function Footer() {
    return (
        <div style={{ backgroundColor: '#954535' }} className='container-fluid text-light'>
            <div className='row p-4'>
                <div className="col-lg-4">
                    <h2>AI rBuilder</h2>
                    <p className='textAlign:"justify-content"'>
                        The Attendance Marking Web Application automates daily check-ins, tracks user presence in real time, and maintains accurate digital logs to eliminate manual errors. The main goal of the application is to simplify the attendance tracking process and help organizations or institutions manage records effortlessly in just a few clicks. Users can mark their daily attendance, monitor schedules, view detailed reports, and export data in formats such as PDF
                    </p>
                </div>
                <div className="col-lg-4"></div>

                <div className="col-lg-4 ps-5">
                    <div className='row p-1'>
                        <div className="col-lg-5"></div>
                        <div className="col-lg-7">
                            <h2 className=''>Contact Us</h2>
                            <p><MdEmail />attendance@gmail.com</p>
                            <p><FaPhoneAlt />8451736281</p>
                            <h4>Connect With Us</h4>
                            <div className='fs-5 pe-4'>
                                <FaInstagram className='' />
                                <LuFacebook className='mx-3' />
                                <FaWhatsapp />
                                <FaGithub className='ms-3' />
                            </div>
                        </div>
                    </div>


                </div>
                <h5 className='text-center pt-2 ps-5'>Designed & built with ❤️ using React</h5>
            </div>
        </div>
    )
}

export default Footer
