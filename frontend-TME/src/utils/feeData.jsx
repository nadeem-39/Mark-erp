import { useEffect, useState, useContext } from "react";
import ipContext from "./ipAddressContext";

const feeData = () => {
  let [fee, setFee] = useState([]);
  const { ipAddress } = useContext(ipContext);

  useEffect(() => {
    fetchData();
  }, []);

  let fetchData = async () => {
    let data = await fetch(`http://${ipAddress}:8000/fee/allStudents`);
    let json = await data.json();
    // console.log(json);

    setFee(json);
  };
  //   console.log(students);
  return fee;
};

export default feeData;
