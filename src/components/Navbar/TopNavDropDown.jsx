// function TopNavDropDown(props) {
//   const { label } = props;
//   const [isOpen, setIsOpen] = useState(false);
//   return (
//     <li
//       className="nav-item dropdown"
//       onMouseEnter={() => setIsOpen(true)}
//       onMouseLeave={() => setIsOpen(false)}
//     >
//       <a
//         href="#"
//         className="nav-link dropdown-toggle"
//         data-bs-toggle="dropdown"
//       >
//         {label}{" "}
//         <span className={`nav-arrow ${isOpen? 'open':""}`}>
//           <svg
//             width="10"
//             height="10"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="1.5"
//             viewBox="0 0 10 10"
//           >
//             <path d="M1 4 L5 8 L9 4" />
//             </svg>
//         </span>
//       </a>
//       <DropdownMenu />
//     </li>
//   );
// }

// export default TopNavDropDown;

// import React, { useState } from "react";
// import DropdownMenu from "./DropDownMenu";
// import "./Navbar/Navbar.css";

// export default function TopNavDropDown({ item, data, hasChildren }) {
//   const [isOpen, setIsOpen] = useState(false);

//   if (!hasChildren) {
//     return (
//       <li>
//         <a
//           href={item.url || "#"}
//           className="nav-link dropdown-toggle"
//           aria-haspopup="true"
//           aria-expanded="false"
//         >
//           {item.name}
//         </a>
//       </li>
//     );
//   }

//   return (
//     <li className="nav-item dropdown">
//       <a href={item.url || "#"} className="nav-link dropdown-toggle">
//         {item.name}
//         <span className="dropdown-icon">
//           {" "}
//           <svg
//             width="10"
//             height="10"
//             viewBox="0 0 10 10"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="1.5"
//           >
//             <path d="M1 4 L5 8 L9 4" />
//           </svg>
//         </span>
//       </a>
//       <DropdownMenu parentId={item.id} data={data} />
//     </li>
//   );
// }

import React, { useState } from "react";
import DropdownMenu from "./DropDownMenu";
import "./Navbar.css";

export default function TopNavDropDown({ item, data, hasChildren }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleMouseEnter = () => setIsOpen(true);
  const handleMouseLeave = () => setIsOpen(false);
  if (!hasChildren) {
    return (
      <li>
        <a
          href={item.url || "#"}
          className="nav-link dropdown-toggle"
          aria-haspopup="true"
          aria-expanded="false"
        >
          {item.name}
        </a>
      </li>
    );
  }

  return (
    <li
      className="nav-item dropdown"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <a href={item.url || "#"} className="nav-link dropdown-toggle">
        {item.name}
        <span className="dropdown-icon" style={{ marginLeft: 6 }}>
          <ArrowIcon open={isOpen} />
        </span>
      </a>
      <DropdownMenu parentId={item.id} data={data} open={isOpen} />
    </li>
  );
}

/** Simple arrow component — down when closed, up when open.
 *  Using small SVG chevrons — replace with your own SVG if you prefer.
 */
function ArrowIcon({ open }) {
  // down arrow (closed)
  const down = (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        d="M2 4.5 L6 8.5 L10 4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  // up arrow (open)
  const up = (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        d="M2 7.5 L6 3.5 L10 7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  return open ? up : down;
}
