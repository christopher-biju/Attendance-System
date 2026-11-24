import React, { useState } from 'react'
import Button from '@mui/material/Button';
import division from "../../src/assets/division.json";
import student from "../../src/assets/student.json";
import { FormControl, InputLabel, MenuItem, Select, Stack, TextField } from '@mui/material';
import { toast } from 'react-toastify';

function register() {
    const [studentName, setStudentName] = useState("")
    const [studentClass, setStudentClass] = useState("")
    const registerstd = () => {
        if(studentName && studentClass){
            console.log(studentName);
            console.log(studentClass);
        }
        else{
            toast.warning("please fill the form completely !")
        }
    };
    return (
        <div className='p-5' style={{ height: '80vh' }}>
            <div className='d-flex justify-content-center align-items-center'>
                <div className='shadow rounded p-4 mt-5' style={{ height: '350px', width: '560px' }}>
                    <Stack spacing={2} sx={{ width: '70%', mt: 2 }}>
                        <TextField
                            id="full-name"
                            label="Full Name"
                            variant="standard"
                            onChange={e => setStudentName(e.target.value)}
                        />
                        <FormControl variant="standard" className='w-75 container-fluid my-5'>
                            <InputLabel id="demo-simple-select-label">Select Class</InputLabel>
                            <Select
                                onChange={e => setStudentClass(e.target.value)}
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                value={studentClass ?? ""}
                            >
                                {
                                    division.class.map(divi => (
                                        <MenuItem key={divi} value={divi}>{divi}</MenuItem>
                                    ))
                                }
                            </Select>
                        </FormControl>
                    </Stack>
                    <div className='text-end mt-5'>
                        <Button onClick={registerstd} className='bg-primary text-white'>Register Student</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default register
