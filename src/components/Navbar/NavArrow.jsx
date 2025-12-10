import "./Navbar/Navbar.css";

function NavArrow({ direction }) {
  const arrow = {
    right: (
      <svg
        width="10"
        height="10"
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        viewBox="0 0 10 10"
        className="nav-arrow"
      >
        <text x="0" y="8" fontSize="10" fontFamily="monospace">
          {">"}
        </text>
      </svg>
    ),
    left: (
      <svg
        width="10"
        height="10"
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        viewBox="0 0 10 10"
        className="nav-arrow"
      >
        <text x="0" y="8" fontSize="10" fontFamily="monospace">
          {"<"}
        </text>
      </svg>
    ),
    down: (
      <svg
        width="10"
        height="10"
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        viewBox="0 0 10 10"
        className="nav-arrow"
      >
        <text x="0" y="8" fontSize="10" fontFamily="monospace">
          {"v"}
        </text>
      </svg>
    ),
  };

  return <span className="nav-arrow">{arrow[direction]}</span>;
}

export default NavArrow;
