import { useParams } from "react-router-dom";
import studentsData from "../utils/studentsData";
import { useState, useEffect, useContext } from "react";
import TakingAttendaceButton from "./TakingAttendaceButton";
import attendaceData from "../utils/attendacneData";
import ipContext from "../utils/ipAddressContext";

const TakingAttendace = () => {
  //   let [viewSubmitDev, setViewSubmitDev] = useState(false);
  const { ipAddress } = useContext(ipContext);
  let { className, subject } = useParams();

  let data = studentsData();

  let output = data.filter(
    (e) =>
      e.class == className && e.subjects.toLowerCase().indexOf(subject) > -1
  );

  let codeAndStatusArr = [];
  output.forEach((e) => codeAndStatusArr.push({ code: e.code, status: true }));
  //   console.log(codeAndStatusArr);

  //update atttendance
  let updateAttendace = async () => {
    let absentArray = codeAndStatusArr.filter((e) => !e.status);
    let presentArray = codeAndStatusArr.filter((e) => e.status);

    let confirmSubmit = confirm(
      `Presents ${presentArray.length} and Absents ${absentArray.length}`
    );

    let attendanceData = {
      presentStudents: presentArray,
      absentStudents: absentArray,
    };

    if (confirmSubmit) {
      // console.log("i am confirmation pannel");

      try {
        const res = await fetch(
          `http://${ipAddress}:8000/attendance/updateAttendace`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(attendanceData),
          }
        );

        alert("Attendace successfully updated");
      } catch (err) {
        console.error("Error:", err);
        alert("Upload failed");
      }
    }
  };

  return (
    <div className="w-6/12">
      <div className="w-full ">
        <h1 className="font-bold text-3xl text-center">
          Class {className}th Attendace
        </h1>
        {output.map((e) => (
          <TakingAttendaceButton
            attendanceArray={codeAndStatusArr}
            key={e.code}
            data={e}
          />
        ))}
        <div className="m-2">
          <button
            className="bg-blue-500 text-white rounded w-9/12 h-12"
            onClick={() => updateAttendace()}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default TakingAttendace;
