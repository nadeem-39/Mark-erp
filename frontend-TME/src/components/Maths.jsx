import greenMans from "/images/greenMans.png";
import redMans from "/images/redMans.png";
import openBookPNG from "/images/open-book.png";
import Card from "./Card";
import studentsData from "../utils/studentsData";
import { Link } from "react-router-dom";
import attendaceData from "../utils/attendacneData";
import resultImg from "/images/resultImage.png";

const Maths = () => {
  let data = studentsData();
  let attendance = attendaceData();
  let allStudentsInMaths = data.filter(
    (e) => e.subjects.toLowerCase().indexOf("math") > -1
  );

  let mathsStudentsCode = new Set();

  allStudentsInMaths.forEach((Element) => mathsStudentsCode.add(Element.code));

  console.log("mathsStudentCode", mathsStudentsCode);

  let mathsStudentsAttendace = attendance.filter((e) =>
    mathsStudentsCode.has(e.code)
  );

  console.log("mathsStudentAttendance", mathsStudentsAttendace);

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

  for (const student of allStudentsInMaths) {
    let className = student.class;
    let attendanceStatus = [];

    for (const element of mathsStudentsAttendace) {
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
        Maths Attendace
      </h1>
      <div className="">
        <div className="flex m-2">
          <Card
            title={"Total Students"}
            numbers={allStudentsInMaths.length}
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
                allStudentsInMaths.length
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
          <Link to={"/Attendance/12/math"}>
            <Card title={"Take Attendance"} image={openBookPNG} />
          </Link>
          <Link to={"/Result/12/maths"}>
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
          <Link to={"/Attendance/11/math"}>
            <Card title={"Take Attendance"} image={openBookPNG} />
          </Link>
          <Link to={"/Result/11/maths"}>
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
          <Link to={"/Attendance/10/math"}>
            <Card title={"Take Attendance"} image={openBookPNG} />
          </Link>
          <Link to={"/Result/10/maths"}>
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
          <Link to={"/Attendance/9/math"}>
            <Card title={"Take Attendance"} image={openBookPNG} />
          </Link>
          <Link to={"/Result/9/maths"}>
            <Card title={"Add Test Marks"} image={resultImg} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Maths;
