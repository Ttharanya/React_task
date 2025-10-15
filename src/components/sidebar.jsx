import { Link, useLocation } from "react-router-dom";
import "../index.css";

function SideBar() {
  const location = useLocation();

  return (
    <aside>
      <div>
        <div>
          <Link to="/" >
            <button style={{fontWeight:"bold", fontSize:"15px"}}
              className={`button ${
                location.pathname === "/" ? "active" : ""
              }`}
            >
              Home
            </button>
          </Link>
        </div>
        <div>
          <Link to="/table">
            <button style={{fontWeight:"bold", fontSize:"15px"}}
              className={`button ${
                location.pathname === "/table" ? "active" : ""
              }`}
            >
              Table
            </button>
          </Link>
        </div>
      </div>
    </aside>
  );
}

export default SideBar;
