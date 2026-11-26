import React, { useState } from 'react';
import division from "../assets/division.json";
import { Button, FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material';
import { getAttendance } from '../service/apiService';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

function ViewAttendance() {
  const [attendance, setAttendance] = useState({
    division: "",
    hour: "",
    date: ""
  });
  const [students, setAllStudents] = useState([]);
  const stdList = students.find(
    (val) =>
      val.division == attendance.division &&
      val.hour == attendance.hour &&
      val.date == attendance.date
  );
  const viewAttendanceList = async () => {
    const { division, hour, date } = attendance;
    if (division && hour && date) {
      const response = await getAttendance();
      if (response.status == 200) {
        console.log(response.data);
        setAllStudents(response.data);
      }
    } else {
      toast.warning("Please give all the details!");
    }
  };
  const combinedStudents = stdList
    ? [
        ...(stdList.present || []).map((name) => ({ name, status: "Present" })),
        ...(stdList.absent || []).map((name) => ({ name, status: "Absent" })),
      ]
    : [];
  return (
    <div className="p-5" style={{ minHeight: "100vh" }}>
      <div className="shadow rounded p-4">
        <div className="row">
          <div className="col-4">
            <FormControl variant="standard" className="w-75 container-fluid mb-5">
              <InputLabel id="class-select-label">Select Class</InputLabel>
              <Select
                onChange={(e) => setAttendance({ ...attendance, division: e.target.value })}
                labelId="class-select-label"
                id="class-select"
                label="Select Class"
                value={attendance.division ?? ""}
              >
                {division?.class?.map((divi) => (
                  <MenuItem key={divi} value={divi}>
                    {divi}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </div>
          <div className="col-4">
            <FormControl variant="standard" className="w-75 container-fluid mb-5">
              <InputLabel id="hour-select-label">Select Hour</InputLabel>
              <Select
                onChange={(e) => setAttendance({ ...attendance, hour: e.target.value })}
                labelId="hour-select-label"
                id="hour-select"
                label="Select Hour"
                value={attendance.hour ?? ""}
              >
                {division?.hour?.map((divi) => (
                  <MenuItem key={divi} value={divi}>
                    {divi}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </div>
          <div className="col-4">
            <TextField
              id="attendance-date"
              label="Select Date"
              type="date"
              variant="standard"
              className="w-75"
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
        <div className="text-end">
          <Button onClick={viewAttendanceList} className="bg-primary text-white">
            View Attendance
          </Button>
        </div>
        <div>
          <div className="mt-4">
            {stdList ? (
              <>
                <h5 className="mb-3">Subject: {stdList.subject}</h5>
                <table className="table table-hover table-striped align-middle">
                  <thead>
                    <tr className="table-dark">
                      <th style={{ width: "15%" }}>Roll No</th>
                      <th style={{ width: "50%" }}>Students</th>
                      <th style={{ width: "35%" }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {combinedStudents.map((student, indx) => (
                      <tr key={indx}>
                        <td>{indx + 1}</td>
                        <td>{student.name}</td>
                        <td>
                          <span
                            className={`badge ${
                              student.status === "Present" ? "bg-success" : "bg-danger"
                            }`}
                          >
                            {student.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            ) : (
              students.length > 0 && (
                <p className="text-danger text-center mt-3">
                  No attendance found for the selected Class, Hour, and Date.
                </p>
              )
            )}
          </div>
          <div className="text-end">
            <Link to={"/"} style={{ backgroundColor: "#5f2322" }} className="mt-2 btn text-light">
              Go Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewAttendance;