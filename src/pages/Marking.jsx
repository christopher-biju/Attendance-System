import React, { useEffect, useState } from 'react'
import division from "../assets/division.json";
import { Button, FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material';
import { getAllStudents } from '../service/apiService'
import { saveAttendanceApi } from '../service/apiService'
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

function Marking() {
    const navigate = useNavigate()
    const [attendance, setAttendance] = useState({
        division: "", present: [], absent: [], subject: "", hour: "", date: ""
    });
    const [students, setAllStudents] = useState([])
    const stdList = students.filter(val => val.Class == attendance.division)
    console.log(stdList);
    const handelMark = async () => {
        const response = await getAllStudents()
        if (response.status == 200) {
            setAllStudents(response.data)
        }
    }
    const saveAttendance = async () => {
        const { division, present, absent, subject, hour, date } = attendance;

        if (
            division &&
            subject &&
            hour &&
            date &&
            present.length + absent.length === stdList.length
        ) {
            const response = await saveAttendanceApi(attendance);
            console.log(response);
            toast.success("Attendance Marked successfully");
            navigate(`/`);
        } else {
            toast.warning("please fill the form completely !");
        }
    };
    return (
        <div className='p-5' style={{ height: '100vh' }}>
            <div className='shadow rounded p-4'>
                <div className='row'>
                    <div className='col-3'>
                        <FormControl variant="standard" className='w-75 container-fluid mb-5'>
                            <InputLabel id="demo-simple-select-label">Select Class</InputLabel>
                            <Select
                                onChange={e => setAttendance({ ...attendance, division: e.target.value })}
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                label="job"
                                value={attendance.division ?? ""}
                            >
                                {
                                    division.class.map(divi => (
                                        <MenuItem key={divi} value={divi}>{divi}</MenuItem>
                                    ))
                                }
                            </Select>
                        </FormControl>
                    </div>
                    <div className='col-3'>
                        <FormControl variant="standard" className='w-75 container-fluid mb-5'>
                            <InputLabel id="demo-simple-select-label">Select Hour</InputLabel>
                            <Select
                                onChange={e => setAttendance({ ...attendance, hour: e.target.value })}
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                label="Hour"
                                value={attendance.hour ?? ""}
                            >
                                {
                                    division.hour.map(divi => (
                                        <MenuItem key={divi} value={divi}>{divi}</MenuItem>
                                    ))
                                }
                            </Select>
                        </FormControl>
                    </div>
                    <div className='col-3'>
                        <FormControl variant="standard" className='w-75 container-fluid mb-5'>
                            <InputLabel id="demo-simple-select-label">Select Subject</InputLabel>
                            <Select
                                onChange={e => setAttendance({ ...attendance, subject: e.target.value })}
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                label="Subject"
                                value={attendance.subject ?? ""}
                            >
                                {
                                    division.subjects.map(divi => (
                                        <MenuItem key={divi} value={divi}>{divi}</MenuItem>
                                    ))
                                }
                            </Select>
                        </FormControl>
                    </div>
                    <div className="col-3">
                        <TextField
                            id="attendance-date"
                            label="Select Date"
                            type="date"
                            variant="standard"
                            className="container-fluid "
                            value={attendance.date ?? ""}
                            onChange={(e) => setAttendance({ ...attendance, date: e.target.value })}
                            slotProps={{
                                inputLabel: {
                                    shrink: true,
                                },
                            }}
                        />
                    </div>
                </div>
                <div className='text-end'>
                    <Button onClick={handelMark} className='bg-primary text-white'>Mark Attendance</Button>
                </div>
                {
                    stdList.length > 0 &&
                    <div>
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
                                    {stdList.map((val, indx) => {
                                        const isPresent = attendance.present.includes(val.fullname);
                                        const isAbsent = attendance.absent.includes(val.fullname);

                                        return (
                                            <tr key={indx}>
                                                <td>{indx + 1}</td>
                                                <td>{val.fullname}</td>
                                                <td>
                                                    <span
                                                        className={`badge ${isPresent ? "bg-success" : isAbsent ? "bg-danger" : "bg-warning text-dark"
                                                            }`}
                                                    >
                                                        {isPresent ? "Present" : isAbsent ? "Absent" : "Pending"}
                                                    </span>
                                                </td>
                                                <td>
                                                    <Button
                                                        onClick={() =>
                                                            setAttendance({
                                                                ...attendance,
                                                                present: [...new Set([...attendance.present, val.fullname])],
                                                                absent: attendance.absent.filter((name) => name !== val.fullname),
                                                            })
                                                        }
                                                        className="bg-success text-white"
                                                    >
                                                        Present
                                                    </Button>
                                                    <Button
                                                        onClick={() =>
                                                            setAttendance({
                                                                ...attendance,
                                                                absent: [...new Set([...attendance.absent, val.fullname])],
                                                                present: attendance.present.filter((name) => name !== val.fullname),
                                                            })
                                                        }
                                                        className="bg-danger text-white ms-2"
                                                    >
                                                        Absent
                                                    </Button>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                        <div className='text-end'>
                            <Button onClick={saveAttendance} className='bg-success text-white ms-2'>Submit</Button>
                        </div>
                    </div>
                }
            </div>
        </div>
    )
}

export default Marking
