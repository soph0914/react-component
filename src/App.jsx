import { Routes, Route, Link } from "react-router-dom";
import Greetings from "./components/Greetings";

function App() {
  return (
    <div>
      <h1>My React Website</h1>

      <nav>
        <Link to="/">Greetings</Link> |{" "}
        <Link to="/profiles">Profiles</Link> |{" "}
        <Link to="/hobbies">My Hobbies</Link>
      </nav>

      <hr />

      <Routes>
        <Route path="/" element={<Greetings />} />
        <Route path="/profiles" element={<Greetings />} />
        <Route path="/hobbies" element={<Greetings />} />
      </Routes>
    </div>
  );
}

export default App;