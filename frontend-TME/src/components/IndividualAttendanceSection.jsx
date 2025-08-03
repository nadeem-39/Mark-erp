import Button from "./Button";
import AttendnaceShowDiv from "./AttendaceShowDiv";

const IndvidualAttendanceSection = (props) => {
  // console.log("I am attendance page", props);
  let attendanceArray = props.attendance.attendance;
  console.log(attendanceArray);

  return (
    <div>
      {attendanceArray.map((e, index) => (
        <AttendnaceShowDiv attendanceData={e} key={index} />
      ))}
    </div>
  );
};

export default IndvidualAttendanceSection;
