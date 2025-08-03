import { useEffect, useState, useContext } from "react";
import ipContext from "./ipAddressContext";

const attendaceData = () => {
  let [attendace, setAttendace] = useState([]);
  const { ipAddress } = useContext(ipContext);

  useEffect(() => {
    fetchData();
  }, []);

  let fetchData = async () => {
    let data = await fetch(`http://${ipAddress}:8000/attendance/allStudents`);
    let json = await data.json();
    // console.log(json);

    setAttendace(json);
  };
  //   console.log(students);
  return attendace;
};

export default attendaceData;
