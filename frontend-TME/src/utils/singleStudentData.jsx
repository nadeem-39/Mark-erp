import { useEffect, useState, useContext } from "react";
import ipContext from "./ipAddressContext";
const singleStudentsData = (code) => {
  const { ipAddress } = useContext(ipContext);
  let [students, setStudents] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  let fetchData = async () => {
    let student = await fetch(
      `http://${ipAddress}:8000/student/singleStudent/${code}`
    );
    let studentJson = await student.json();
    let attendance = await fetch(
      `http://${ipAddress}:8000/attendance/singleStudent/${code}`
    );
    let attendanceJson = await attendance.json();
    let fee = await fetch(`http://${ipAddress}:8000/fee/singleStudent/${code}`);
    let feeJson = await fee.json();
    let result = await fetch(
      `http://${ipAddress}:8000/result/singleStudent/${code}`
    );
    let resultJson = await result.json();
    // console.log(json);
    let arr = [];
    arr.push(studentJson);
    arr.push(attendanceJson);
    arr.push(feeJson);
    arr.push(resultJson);

    setStudents(arr);
  };
  //   console.log(students);
  return students;
};

export default singleStudentsData;
