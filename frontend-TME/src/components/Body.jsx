import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./Nevigation";
import Fees from "./Fees";
import Student from "./Students";
import Message from "./Message";
import Physics from "./Physics";
import Chemistry from "./Chemistry";
import Maths from "./Maths";
import Computer from "./Computer";
import StudentForm from "./StudentForm";
import AllStudentsView from "./AllStudentsView";
import TakingAttendace from "./takingAttendace";
import IndividualStudent from "./IndividualStudent";
import AddResultSubAndClassWise from "./AddResultSubAndClassWise";
import EditStudentForm from "./EditStudentForm";

const Body = () => {
  return (
    <div className="flex">
      <div className="w-2/12 ms-1 rounded bg-gray-100 fixed top-18 z-50">
        <Navigation />
      </div>

      <div className="flex justify-center bg-gray-100 w-9/12 ms-63 rounded border-2 border-gray-400">
        <Routes>
          <Route path="/" element={<Student />} />
          <Route path="/Fees" element={<Fees />} />
          <Route path="/Students" element={<Student />} />
          <Route path="/Messages" element={<Message />} />
          <Route path="/Physics" element={<Physics />} />
          <Route path="/Chemistry" element={<Chemistry />} />
          <Route path="/Maths" element={<Maths />} />
          <Route path="/Computer" element={<Computer />} />
          <Route path="/StudentForm" element={<StudentForm />} />
          <Route path="/allStudents/:className" element={<AllStudentsView />} />
          <Route
            path="/Attendance/:className/:subject"
            element={<TakingAttendace />}
          />
          <Route
            path="/Result/:className/:subject"
            element={<AddResultSubAndClassWise />}
          />
          <Route path="/Student/:studentCode" element={<IndividualStudent />} />
          <Route
            path="/EditStudentForm/:studentCode"
            element={<EditStudentForm />}
          ></Route>
        </Routes>
      </div>
    </div>
  );
};

export default Body;
