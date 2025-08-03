import { Link } from "react-router-dom";
import Button from "./Button";

const Navigation = () => {
  return (
    <div className="flex-col rounded">
      <Link to="/Fees">
        <div className="fees mb-2 ms-2  bg-green-700 rounded">
          <Button text={"Fees"} />
        </div>
      </Link>
      <Link to="/Students">
        <div className="students mb-2 ms-2  bg-green-700 rounded">
          <Button text={"Students"} />
        </div>
      </Link>
      <Link to="/Messages">
        <div className="message mb-2 ms-2  bg-green-700 rounded">
          <Button text={"Message Services"} />
        </div>
      </Link>
      <Link to="/Physics">
        <div className="physics mb-2 ms-2  bg-green-700 rounded">
          <Button text={"Physics"} />
        </div>
      </Link>
      <Link to="/Chemistry">
        <div className="chemistry mb-2 ms-2  bg-green-700 rounded">
          <Button text={"Chemistry"} />
        </div>
      </Link>
      <Link to="/Maths">
        <div className="maths mb-2 ms-2  bg-green-700 rounded">
          <Button text={"Maths"} />
        </div>
      </Link>
      <Link to="/Computer">
        <div className="computer mb-2 ms-2  bg-green-700 rounded">
          <Button text={"Computer"} />
        </div>
      </Link>
    </div>
  );
};

export default Navigation;
