import moneyIcon from "/images/moneyIcon.png";
import Card from "./Card";
import feeData from "../utils/feeData";
import { useState } from "react";

const Fees = () => {
  let [paid, setPaid] = useState(false);
  let [unpaid, setUnpaid] = useState(false);
  let allData = feeData();
  let date = new Date();
  let month = date.getMonth();
  // console.log(month);

  let unpaidStudents = [];
  let paidStudents = [];

  // let class12Paid = [];
  // let class11Paid = [];
  // let class10Paid = [];
  // let class9Paid = [];

  // let class12Unpaid = [];
  // let class11Unpaid = [];
  // let class10Unpaid = [];
  // let class9Unpaid = [];

  // console.log(allData);

  for (let data of allData) {
    if (data?.fee[data?.fee?.length - 1]?.month - 1 == month)
      paidStudents.push(data);
    else unpaidStudents.push(data);
  }

  console.log("unpaid", unpaidStudents);
  console.log("paid", paidStudents);

  return (
    <div className="w-full ">
      <h1 className="w-full text-center font-bold text-4xl text-green-700">
        Current Month Fee
      </h1>

      <div className="flex m-2">
        <button onClick={() => setPaid(!paid)}>
          <Card
            title={"Paid Students"}
            numbers={paidStudents.length}
            image={moneyIcon}
          />
        </button>
        <button onClick={() => setUnpaid(!unpaid)}>
          <Card
            title={"Unpaid Students"}
            numbers={unpaidStudents.length}
            image={moneyIcon}
          />
        </button>
      </div>

      {!paid ? null : (
        <div className="paidStudentList mb-4">
          <h1 className="text-green-700 font-bold text-2xl ml-4 ">
            Paid Students
          </h1>
          {paidStudents.map((e) => (
            <div
              key={e.code}
              className="bg-blue-500 text-white flex w-3/12 ml-4 p-2 rounded mb-2 items-center justify-center "
            >
              <p className="pr-4">{e.code}</p>
              <p>{"Last Paid Month - " + e.fee[e.fee.length - 1]?.month}</p>
            </div>
          ))}
        </div>
      )}

      {!unpaid ? null : (
        <div className="unpaidStudentList">
          <h1 className="text-green-700 font-bold text-2xl ml-4 ">
            Unpaid Students
          </h1>
          {unpaidStudents.map((e) => (
            <div
              key={e.code}
              className="bg-red-800 text-white flex w-3/12 ml-4 p-2 rounded mb-2 items-center justify-center "
            >
              <p className="pr-4">{e.code}</p>
              <p>{"Last Paid Month - " + e.fee[e.fee.length - 1]?.month}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Fees;
