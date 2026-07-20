import "../App.css";
import { useLocation } from "react-router-dom";

function Greetings() {
  const { pathname } = useLocation();

  let text = "";

  if (pathname === "/") {
    text = "Greetings";
  } else if (pathname === "/profiles") {
    text = "Profiles";
  } else if (pathname === "/hobbies") {
    text = "My Hobbies";
  }

  return (
    <div className="container">
      <div className="card">
        <h2>{text}</h2>
      </div>
    </div>
  );
}

export default Greetings;