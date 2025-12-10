import React, { useState } from "react";
import NavArrow from "./NavArrow";
import "./Navbar/Navbar.css";

// const DropDownItemWithSub = ({ label, children }) => {
//   const [isHovered, setIsHovered] = useState(false);

//   return (
//     <li
//       className="dropend position-static"
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//       style={{ position: "relative" }}
//     >
//       <a
//         href="#"
//         className="dropdown-item dropdown-toggle d-flex align-items-center justify-content-between"
//       >
//         <span className="dropdown-label">{label}</span>
//         <NavArrow direction={isHovered ? "right" : "left"} />
//       </a>

//       <ul
//         className="dropdown-menu"
//         style={{
//           display: isHovered ? "block" : "none",
//           position: "absolute",
//           top: 0,
//           left: "100%",
//           zIndex: 1000,
//         }}
//       >
//         {children}
//       </ul>
//     </li>
//   );
// };

// export default DropDownItemWithSub;

export default function DropDownItemWithSub({ item, data }) {
  const [isHovered, setIsHovered] = useState(false);
  const children = data.filter((d) => d.parentId === item.id);

  return (
    <li
      className="dropend position-static"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ position: "relative" }}
    >
      <a
        href="#"
        className="dropdown-item dropdown-toggle d-flex align-items-center justify-content-between"
      >
        <span className="dropdown-label">{item.name}</span>
        <span className={`nav-arrow ${isHovered ? "open" : ""}`}>
          {/* small arrow */}
        </span>
      </a>

      {/* nested menu (positioned to the right like your old markup) */}
      <ul
        className="dropdown-menu"
        style={{
          display: isHovered ? "block" : "none",
          position: "absolute",
          top: 0,
          left: "100%",
          zIndex: 1000,
        }}
      >
        {children.map((c) => {
          const hasChildren = data.some((d) => d.parentId === c.id);
          return hasChildren ? (
            <DropDownItemWithSub key={c.id} item={c} data={data} />
          ) : (
            <li key={c.id}>
              <a href="#" className="dropdown-item">
                {c.name}
              </a>
            </li>
          );
        })}
      </ul>
    </li>
  );
}