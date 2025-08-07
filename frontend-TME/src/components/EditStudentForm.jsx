import { useState, useContext, useEffect } from "react";
import { useParams } from "react-router-dom";
import studentsData from "../utils/studentsData";
import ipContext from "../utils/ipAddressContext";
import singleStudentsData from "../utils/singleStudentData";

const EditStudentForm = () => {
  const { ipAddress } = useContext(ipContext);
  const { studentCode } = useParams();
  //   console.log(studentCode);

  let singleStudent = singleStudentsData(studentCode);
  let fatchedStudent = singleStudent[0];
  console.log("fatch", fatchedStudent);

  const [formData, setFormData] = useState({
    name: "",
    code: "",
    fatherName: "",
    fatherNo: "",
    studentNo: "",
    entryTime: "",
    exitTime: "",
    admissionDate: "",
    remarks: "",
    subjects: "",
    class: "",
  });
  const [image, setImage] = useState(null);
  let totalData = studentsData();

  function fillOldData() {
    setFormData({
      name: fatchedStudent?.name,
      code: fatchedStudent?.code,
      fatherName: fatchedStudent?.fatherName,
      fatherNo: fatchedStudent?.fatherNo,
      studentNo: fatchedStudent?.studentNo,
      entryTime: fatchedStudent?.entryTime,
      exitTime: fatchedStudent?.exitTime,
      admissionDate: fatchedStudent.admissionDate.slice(0, 10),
      remarks: fatchedStudent?.remarks,
      subjects: fatchedStudent?.subjects,
      class: fatchedStudent?.class,
    });
    // console.log("fatch", fatchedStudent);
  }

  // Input handlers

  const handleChange = (e) => {
    setFormData(() => ({
      ...formData,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(
        `http://${ipAddress}:8000/student/updateStudent`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await res.json();

      alert(result.result);
    } catch (err) {
      console.error("Error:", err);
      alert();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 space-y-4 w-10/12">
      <button
        type="button"
        className="bg-blue-500 text-white px-4 py-2 rounded w-full"
        onClick={() => {
          fillOldData();
        }}
      >
        Click To Fill Old Data
      </button>
      <div className="flex items-center w-full">
        <label className="me-2 w-40 text-center bg-gray-500 rounded p-2 text-white">
          ID*
        </label>
        <p className="border p-2 w-full rounded">
          {" "}
          {formData.code} Code can't be change If you want to change
          <b> Delete</b> the student and fill new form
        </p>
      </div>

      <div className="flex items-center w-full">
        <label className="me-2 w-40 text-center bg-gray-500 rounded p-2 text-white">
          Class
        </label>
        <input
          type="number"
          name="class"
          placeholder="Student Class"
          value={formData.class}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
      </div>

      <div className="flex items-center w-full">
        <label className="me-2 bg-gray-500 w-40 text-center rounded p-2 text-white">
          Name
        </label>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
      </div>
      {/* here father is used as parents */}
      <div className="flex items-center w-full">
        <label className="me-2 bg-gray-500 w-40 text-center rounded p-2 text-white">
          Parent's Name
        </label>
        <input
          type="text"
          name="fatherName"
          placeholder="Enter Father's Name"
          value={formData.fatherName}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
      </div>
      {/* here father is used as parents */}
      <div className="flex items-center w-full">
        <label className="me-2 bg-gray-500 w-40 text-center rounded p-2 text-white">
          Parents's Mob
        </label>
        <input
          type="number"
          name="fatherNo"
          min="1000000000"
          max="9999999999"
          placeholder="Enter Father's Mobile Number"
          value={formData.fatherNo}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
      </div>

      <div className="flex items-center w-full">
        <label className="me-2 bg-gray-500 w-40 text-center rounded p-2 text-white">
          Student's Mob
        </label>
        <input
          type="number"
          name="studentNo"
          placeholder="Enter Student's Mobile Number"
          min="1000000000"
          max="9999999999"
          value={formData.studentNo}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
      </div>

      <div className="flex items-center w-full">
        <label className="me-2 bg-gray-500 w-40 text-center rounded p-2 text-white">
          Entry Time
        </label>
        <input
          type="time"
          name="entryTime"
          placeholder="Enter Entry Time"
          value={formData.entryTime}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
      </div>

      <div className="flex items-center w-full">
        <label className="me-2 bg-gray-500 w-40 text-center rounded p-2 text-white">
          Exit Time
        </label>
        <input
          type="time"
          name="exitTime"
          placeholder="Enter Exit Time"
          value={formData.exitTime}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
      </div>

      <div className="flex items-center w-full">
        <label className="me-2 bg-gray-500 w-40 text-center rounded p-2 text-white">
          D.O. Admission
        </label>
        <input
          type="date"
          name="admissionDate"
          placeholder="Enter Admission Date"
          value={formData.admissionDate}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
      </div>

      <div className="flex items-center w-full">
        <label className="me-2 bg-gray-500 w-40 text-center rounded p-2 text-white">
          Remarks
        </label>
        <input
          type="text"
          name="remarks"
          placeholder="Enter Remarks"
          value={formData.remarks}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        />
      </div>
      <div className="flex items-center w-full">
        <label className="me-2 bg-gray-500 w-40 text-center rounded p-2 text-white">
          Subjects
        </label>
        <input
          type="text"
          name="subjects"
          placeholder="Enter Subjects like physics chemistry etc"
          value={formData.subjects}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
      </div>

      <button
        type="submit"
        className="bg-green-700 text-white px-4 py-2 rounded w-full"
      >
        Submit
      </button>
    </form>
  );
};

export default EditStudentForm;
