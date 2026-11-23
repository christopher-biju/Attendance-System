import React from 'react'
import division from "../assets/division.json";
import { Button, FormControl, InputLabel, MenuItem, Select } from '@mui/material';

function Marking() {
    return (
        <div className='p-5' style={{ height: '100vh' }}>
            <div className='shadow rounded p-4'>
                <div className='row'>
                    <div className='col-4'>
                        <FormControl variant="standard" className='w-75 container-fluid mb-5'>
                            <InputLabel id="demo-simple-select-label">Select Division</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                label="job"
                            >
                                {
                                    division.class.map(divi => (
                                        <MenuItem key={divi} value={divi}>{divi}</MenuItem>
                                    ))
                                }
                            </Select>
                        </FormControl>
                    </div>
                    <div className='col-4'>
                        <FormControl variant="standard" className='w-75 container-fluid mb-5'>
                            <InputLabel id="demo-simple-select-label">Select Division</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                label="job"
                            >
                                {
                                    division.division.map(divi => (
                                        <MenuItem key={divi} value={divi}>{divi}</MenuItem>
                                    ))
                                }
                            </Select>
                        </FormControl>
                    </div>
                    <div className='col-4'>
                        <FormControl variant="standard" className='w-75 container-fluid mb-5'>
                            <InputLabel id="demo-simple-select-label">Select Subject</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                label="job"
                            >
                                {
                                    division.subjects.map(divi => (
                                        <MenuItem key={divi} value={divi}>{divi}</MenuItem>
                                    ))
                                }
                            </Select>
                        </FormControl>
                    </div>
                </div>
                <div className='text-end'>
                    <Button className='bg-primary text-white'>Mark Attendance</Button>
                </div>
                <div className='mt-4 '>
                    <table className='table table-hover table-stripped align-middle'>
                        <thead>
                            <tr className='table-dark'>
                                <th style={{ width: '15%' }}>Roll No</th>
                                <th style={{ width: '15%' }}>Students</th>
                                <th style={{ width: '15%' }}>status</th>
                                <th style={{ width: '15%' }} >Ation</th>

                            </tr>
                        </thead>
                        <tbody>
                            <tr >
                                <td>1</td>
                                <td>john saji</td>
                                <td><Button className='bg-warning'></Button></td>
                                <td>
                                    <Button className='bg-success text-white'>Present</Button>
                                    <Button className='bg-danger text-white ms-2'>Present</Button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className='text-end'>
                    <Button className='bg-info text-white'>View Status</Button>
                    <Button className='bg-success text-white ms-2'>Submit</Button>
                </div>
            </div>
        </div>
    )
}

export default Marking
