import { useEffect, useState } from "react";

const TakingAttendaceButton = (props) => {
  const [status, setStatus] = useState(true);
  let bgColor = "bg-green-700";
  if (!status) bgColor = "bg-red-700";

  let { name, code, fatherNo } = props.data;
  let { attendanceArray } = props;

  let changeStatus = () => {
    setStatus(!status);

    for (let i = 0; i < attendanceArray.length; i++) {
      if (attendanceArray[i].code == code)
        attendanceArray[i].status = !attendanceArray[i].status;
    }

    // console.log(attendanceArray);
  };

  //   console.log(attendanceArray);

  return (
    <div className="w-9/12 m-2">
      <button
        onClick={() => changeStatus()}
        className={`rounded w-full h-12 ${bgColor} text-white`}
      >
        {code} - {name}
      </button>
    </div>
  );
};

export default TakingAttendaceButton;
