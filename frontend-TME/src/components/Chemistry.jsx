import greenMans from "/images/greenMans.png";
import redMans from "/images/redMans.png";
import Card from "./Card";
import openBookPNG from "/images/open-book.png";
import resultImg from "/images/resultImage.png";
import studentsData from "../utils/studentsData";
import { Link } from "react-router-dom";
import attendaceData from "../utils/attendacneData";

const Chemistry = () => {
  let data = studentsData();
  let attendace = attendaceData();
  let allStudentsInChemistry = data.filter(
    (e) => e.subjects.toLowerCase().indexOf("chem") > -1
  );

  let chemistryStudentsCode = new Set();

  allStudentsInChemistry.forEach((Element) =>
    chemistryStudentsCode.add(Element.code)
  );

  console.log("chemistryStudentCode", chemistryStudentsCode);

  let chemistryStudentsAttendace = attendace.filter((e) =>
    chemistryStudentsCode.has(e.code)
  );

  console.log("physicsStudentAttendance", chemistryStudentsAttendace);

  // console.log(physicsStudentsAttendace);

  // console.log(physicsStudentsCode);

  let now = new Date();
  now = now.toDateString();

  let class9Present = [];
  let class10Present = [];
  let class11Present = [];
  let class12Present = [];

  let class9Absent = [];
  let class10Absent = [];
  let class11Absent = [];
  let class12Absent = [];

  for (const student of allStudentsInChemistry) {
    let className = student.class;
    let attendanceStatus = [];

    for (const element of chemistryStudentsAttendace) {
      if (element.code == student.code) {
        attendanceStatus = element?.attendance;
        break;
      }
    }

    let dateOfLastAttendClass =
      attendanceStatus[attendanceStatus.length - 1]?.Date;
    let statusOfLastAttendClass =
      attendanceStatus[attendanceStatus.length - 1]?.status;
    // console.log(attendanceStatus);

    // console.log(statusOfLastAttendClass);

    if (className == 12) {
      if (statusOfLastAttendClass && dateOfLastAttendClass == now)
        class12Present.push(student);
      else class12Absent.push(student);
    } else if (className == 11) {
      if (statusOfLastAttendClass && dateOfLastAttendClass == now)
        class11Present.push(student);
      else class11Absent.push(student);
    } else if (className == 10) {
      if (statusOfLastAttendClass && dateOfLastAttendClass == now)
        class10Present.push(student);
      else class10Absent.push(student);
    } else if (className == 9) {
      if (statusOfLastAttendClass && dateOfLastAttendClass == now)
        class9Present.push(student);
      else class9Absent.push(student);
    }
  }

  return (
    <div className="w-full ">
      <h1 className="w-full text-center font-bold text-4xl text-green-700">
        Chemistry Attendace
      </h1>
      <div className="">
        <div className="flex m-2">
          <Card
            title={"Total Students"}
            numbers={allStudentsInChemistry.length}
            image={greenMans}
          />
          <Card
            title={"Total Presents"}
            numbers={
              class12Present.length +
              class11Present.length +
              class10Present.length +
              class9Present.length
            }
            image={greenMans}
          />
          <Card
            title={"Total Absents"}
            numbers={
              class12Absent.length +
              class11Absent.length +
              class10Absent.length +
              class9Absent.length
            }
            image={redMans}
          />
          <Card
            title={"Total Presents(%)"}
            numbers={Math.floor(
              ((class12Present.length +
                class11Present.length +
                class10Present.length +
                class9Present.length) *
                100) /
                allStudentsInChemistry.length
            )}
            image={greenMans}
          />
        </div>
        <h1 className="font-bold  m-2 text-3xl text-green-700">Class 12th</h1>
        <div className="flex m-2">
          <Card
            title={"Total Presents"}
            numbers={class12Present.length}
            image={greenMans}
          />
          <Card
            title={"Total Absents"}
            numbers={class12Absent.length}
            image={redMans}
          />
          <Link to={"/Attendance/12/chem"}>
            <Card title={"Take Attendance"} image={openBookPNG} />
          </Link>
          <Link to={"/Result/12/chemistry"}>
            <Card title={"Add Test Marks"} image={resultImg} />
          </Link>
        </div>
        <h1 className="font-bold m-2 text-3xl text-green-700">Class 11th</h1>
        <div className="flex m-2">
          <Card
            title={"Total Presents"}
            numbers={class11Present.length}
            image={greenMans}
          />
          <Card
            title={"Total Absents"}
            numbers={class11Absent.length}
            image={redMans}
          />
          <Link to={"/Attendance/11/chem"}>
            <Card title={"Take Attendance"} image={openBookPNG} />
          </Link>
          <Link to={"/Result/11/chemistry"}>
            <Card title={"Add Test Marks"} image={resultImg} />
          </Link>
        </div>
        <h1 className="font-bold text-3xl m-2 text-green-700">Class 10th</h1>
        <div className="flex m-2">
          <Card
            title={"Total Presents"}
            numbers={class10Present.length}
            image={greenMans}
          />
          <Card
            title={"Total Absents"}
            numbers={class10Absent.length}
            image={redMans}
          />
          <Link to={"/Attendance/10/chem"}>
            <Card title={"Take Attendance"} image={openBookPNG} />
          </Link>
          <Link to={"/Result/10/chemistry"}>
            <Card title={"Add Test Marks"} image={resultImg} />
          </Link>
        </div>
        <h1 className="font-bold m-2 text-3xl text-green-700">Class 9th</h1>
        <div className="flex m-2">
          <Card
            title={"Total Presents"}
            numbers={class9Present.length}
            image={greenMans}
          />
          <Card
            title={"Total Absents"}
            numbers={class9Absent.length}
            image={redMans}
          />
          <Link to={"/Attendance/9/chem"}>
            <Card title={"Take Attendance"} image={openBookPNG} />
          </Link>
          <Link to={"/Result/9/chemistry"}>
            <Card title={"Add Test Marks"} image={resultImg} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Chemistry;
