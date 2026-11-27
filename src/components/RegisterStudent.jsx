import React, { useState } from 'react'
import Button from '@mui/material/Button';
import division from "../../src/assets/division.json";
import  {saveStudentApi}  from '../service/apiService'
import { FormControl, InputLabel, MenuItem, Select, Stack, TextField } from '@mui/material';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

function register() {
    const navigate = useNavigate()
    const [studentName, setStudentName] = useState({
        fullname: "", Class:""
    });
    const handleSave = async () => {
    //make api call to save resume whenever the finish button clicks
    const { fullname, Class} = studentName

    if (fullname && Class) {
      const response = await saveStudentApi(studentName)
      console.log(response);
      toast.success("Student Registered successfully") 
      navigate(`/`);     
    }
    else {
      toast.warning("please fill the form completely !")
    }
  }
    return (
        <div className='p-5' style={{ height: '80vh' }}>
            <div className='d-flex justify-content-center align-items-center'>
                <div className='shadow rounded p-4 mt-5' style={{ height: '350px', width: '560px' }}>
                    <Stack spacing={2} sx={{ width: '70%', mt: 2 }}>
                        <TextField
                            id="full-name"
                            label="Full Name"
                            variant="standard"
                        value={studentName.fullname} onChange={e => setStudentName({ ...studentName, fullname: e.target.value })}
                        />
                        <FormControl variant="standard" className='w-75 container-fluid my-5'>
                            <InputLabel id="demo-simple-select-label">Select Class</InputLabel>
                            <Select
                                onChange={e => setStudentName({ ...studentName, Class: e.target.value })}
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                value={studentName.Class}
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
                        <Button onClick={handleSave} className='bg-primary text-white'>Register Student</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default register
