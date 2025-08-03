const AttendnaceShowDiv = (props) => {
  let { attendanceData } = props;

  let { Date, status } = attendanceData;
  let currStatus = status ? "Present" : "Absent";

  let styleForAttendance = status
    ? " border-2 rounded border-green-700 text-green-700"
    : " border-2 rounded border-red-700 text-red-700";

  return (
    <div className="flex justify-center m-2 ">
      <div className={`${styleForAttendance} w-6/12  pl-2 pr-2 `}>
        <h1 className="text-center">
          {Date} - {currStatus}
        </h1>
      </div>
      <div>
        <button className="border bg-red-700 text-white rounded pl-1 pr-1 ml-2">
          Delete
        </button>
      </div>
    </div>
  );
};

export default AttendnaceShowDiv;
