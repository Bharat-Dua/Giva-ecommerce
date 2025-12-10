// import DropdownMenu from "./DropDownMenu";

// function NavDropDownList() {
//   return (
//     <>
//       <nav className="navbar navbar-expand-sm">
//         <ul className="navbar-nav">
//           <TopNavDropDown label="Shop by Category" />
//           <li className="nav-item">
//             <a href="#" className="nav-link">
//               Gold with Lab Diamonds
//             </a>
//           </li>
//           <li className="nav-item">
//             <a href="#" className="nav-link">
//               GIVA Gift Card
//             </a>
//           </li>
//           <TopNavDropDown label="Gift Store" />
//           <TopNavDropDown label="Men's Jewellary" />
//           <TopNavDropDown label="Latest Collections" />
//           <TopNavDropDown label="More at GIVA" />
//         </ul>
//       </nav>
//     </>
//   );
// }

// export default NavDropDownList;

import "./Navbar.css";
import TopNavDropDown from "./TopNavDropDown";
import givaData from "../../data"

export default function NavDropDownList() {
  const topNavbarList = givaData.filter((item) => item.parentId === null);
  return (
    <nav className="navbar navbar-expand-sm">
      <ul className="navbar-nav">
        {topNavbarList.map((item) => {
          const hasChildren = givaData.some((d) => d.parentId === item.id);
          return (
            <TopNavDropDown
              key={item.id}
              hasChildren={hasChildren}
              data={givaData}
              item={item}
            />
          );
        })}
      </ul>
    </nav>
  );
}
