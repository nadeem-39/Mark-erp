import { Link, useParams } from "react-router-dom";
import studentsData from "../utils/studentsData";
import greenMans from "/images/greenMans.png";
import Card from "./Card";

const AllStudentsView = () => {
  let data = studentsData();
  let { className } = useParams();
  let output = data.filter((e) => e.class == className);

  return (
    <div className="w-full  ">
      <h1 className="w-full text-center font-bold text-4xl text-green-700">
        {"Class " + className + "th"}
      </h1>

      <div className="flex m-2 flex-wrap">
        {output.map((e) => (
          <Link key={e.code} to={`/Student/${e.code}`}>
            <Card title={e.name + "-" + e.code} image={greenMans} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AllStudentsView;
