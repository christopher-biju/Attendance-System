import axiosService from "../api/axiosService";

export const saveStudentApi = async (studentName) => {
    return await axiosService("POST","/studentDetails",studentName)
}

export const getAllStudents = async () => {
    return await axiosService("GET",`/studentDetails`,{})
}

export const saveAttendanceApi = async (attendance) => {
    return await axiosService("POST","/attendance",attendance)
}

export const getAttendance = async () => {
    return await axiosService("GET",`/attendance`,{})
}
