import { useParams, Link } from "react-router-dom";
import FeeSectionStudent from "./feeSectionInStudent";
import singleStudentsData from "../utils/singleStudentData";
import IndvidualAttendanceSection from "./IndividualAttendanceSection";
import { useContext, useState } from "react";
import IndividualStudentResult from "./IndividualStudentResult";
import ipContext from "../utils/ipAddressContext";

const IndividualStudent = () => {
  let [attendanceButton, setAttendanceButton] = useState(false);
  let [messageButton, setMessageButton] = useState(false);
  let [resultButton, setResultButton] = useState(false);
  let [feeButton, setFeeButton] = useState(false);
  let { ipAddress } = useContext(ipContext);

  // parameters
  let { studentCode } = useParams();

  if (studentCode === "undefined") return "Enter Student ID then Submit ";

  let data = singleStudentsData(studentCode);
  let student = data[0];
  let attendance = data[1];
  let fee = data[2];
  let result = data[3];

  async function name(params) {}

  async function deleteStudent(code) {
    let confirmation = confirm("Do you want to delete " + student.name);
    if (confirmation) {
      try {
        const res = await fetch(
          `http://${ipAddress}:8000/student/deleteStudent/${studentCode}`,
          {
            method: "DELETE",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        const result = await res.json();

        alert(result.result);
      } catch (err) {
        console.error("Error:", err);
        alert();
      }
    }
  }

  // console.log(attendance);

  if (!student) return `Sorry ${studentCode} does not exit.`;

  return (
    <div className="individualStudentData w-11/12">
      <div className="bg-white rounded-2xl pl-4 pr-4 pb-4 pt-1 m-4">
        <h1 className="font-bold text-3xl text-green-700 mb-2 text-center">
          {student?.name} - {student?.code}
        </h1>
        {/* 
        <h1 className="font-bold text-xl m-2"> Class - {student.class}th</h1>
        <h1 className="font-bold text-xl m-2">
          Father's Name - {student?.fatherName}
        </h1>
        <h1 className="font-bold text-xl m-2">
          Father's Mob - {student?.fatherNo}
        </h1>
        <h1 className="font-bold text-xl m-2">
          Student's Mob - {student?.studentNo}
        </h1>
        <h1 className="font-bold text-xl m-2">
          Entry Time - {student?.entryTime}
        </h1>
        <h1 className="font-bold text-xl m-2">
          Exit Time - {student?.exitTime}
        </h1>
        <h1 className="font-bold text-xl m-2">
          Date of Admission - {student?.admissionDate?.substring(0, 10)}
        </h1>
        <h1 className="font-bold text-xl m-2">Remarks - {student?.remarks}</h1>
        <h1 className="font-bold text-xl m-2">
          Subjects - {student?.subjects}
        </h1> */}

        {/* here father is used as parents */}
        <table>
          <tbody>
            <tr>
              <td className="label">Parent's Name </td>
              <td>{student.fatherName}</td>
            </tr>
            <tr>
              <td className="label">Parent's Mob</td>
              <td>{student.fatherNo}</td>
            </tr>
            <tr>
              <td className="label">Student's Mob</td>
              <td>{student.studentNo}</td>
            </tr>
            <tr>
              <td className="label">Entry Time</td>
              <td>{student.entryTime}</td>
            </tr>
            <tr>
              <td className="label">Exit Time</td>
              <td>{student.exitTime}</td>
            </tr>
            <tr>
              <td className="label">Date of Admission</td>
              <td>{student.admissionDate.substring(0, 10)}</td>
            </tr>
            <tr>
              <td className="label">Subjects</td>
              <td>{student.subjects}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="rounded-xl text-center">
        <Link to={`/EditStudentForm/${studentCode}`}>
          <button className="bg-blue-500 w-3/12 text-white p-1 m-2 rounded">
            Edit
          </button>
        </Link>
        <button
          onClick={() => deleteStudent(student.code)}
          className="bg-red-700 w-3/12 text-white p-1 m-2 rounded"
        >
          Delete
        </button>
      </div>

      <div className="bg-white rounded-2xl p-4 m-4">
        <h1
          className="text-2xl text-red-700 text-center font-bold cursor-pointer"
          onClick={() => setFeeButton(!feeButton)}
        >
          View Fee
        </h1>
        {feeButton && (
          <div className="bg-white rounded-2xl p-4 m-4">
            <FeeSectionStudent studentFee={fee} key={studentCode} />
          </div>
        )}
      </div>
      <div className="bg-white rounded-2xl p-4 m-4">
        <h1
          className="text-2xl text-red-700 text-center font-bold cursor-pointer"
          onClick={() => setAttendanceButton(!attendanceButton)}
        >
          View Attendance
        </h1>
        {attendanceButton && (
          <div className="bg-white rounded-2xl p-4 m-4">
            <IndvidualAttendanceSection
              key={studentCode}
              attendance={attendance}
            />{" "}
          </div>
        )}
      </div>
      <div className="bg-white rounded-2xl p-4 m-4">
        <h1
          className="text-2xl text-red-700 text-center font-bold cursor-pointer"
          onClick={() => setResultButton(!resultButton)}
        >
          View Result
        </h1>
        {resultButton && (
          <div className="bg-white rounded-2xl p-4 m-4 w-full">
            <IndividualStudentResult studentResultData={result} />
          </div>
        )}
      </div>
      <div className="bg-white rounded-2xl p-4 m-4">
        <h1
          className="text-2xl text-red-700 text-center font-bold cursor-pointer"
          onClick={() => setMessageButton(!messageButton)}
        >
          Messages Services
        </h1>
        {messageButton && (
          <div className="bg-white rounded-2xl p-4 m-4">
            <FeeSectionStudent code={studentCode} />{" "}
          </div>
        )}
      </div>
    </div>
  );
};

export default IndividualStudent;
