import { useContext } from "react";
import { useEffect, useState } from "react";
import ipContext from "./ipAddressContext";

const studentsData = () => {
  const { ipAddress } = useContext(ipContext);
  let [students, setStudents] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  let fetchData = async () => {
    let data = await fetch(`http://${ipAddress}:8000/student/allStudents`);
    let json = await data.json();
    // console.log(json);

    setStudents(json);
  };
  //   console.log(students);
  return students;
};

export default studentsData;
