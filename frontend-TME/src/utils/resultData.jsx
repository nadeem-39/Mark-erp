import { useEffect, useState, useContext } from "react";
import ipContext from "./ipAddressContext";

const resultData = () => {
  let [result, setResult] = useState([]);
  const { ipAddress } = useContext(ipContext);

  useEffect(() => {
    fetchData();
  }, []);

  let fetchData = async () => {
    let data = await fetch(`http://${ipAddress}:8000/result/allStudents`);
    let json = await data.json();
    // console.log(json);

    setResult(json);
  };
  //   console.log(students);
  return result;
};

export default resultData;
