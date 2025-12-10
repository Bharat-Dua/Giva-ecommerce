import "./Navbar.css";
import { Link } from "react-router-dom";

function NavIconsItems(props) {
  let { icon, label, to = "#", color = "#121212", badgeCount = 0 } = props;
  return (
    <>
      <div className="nav-icon-wrapper" style={{ width: "60px" }}>
        <Link
          to={to}
          className="d-flex flex-column align-items-center justify-content-center text-decoration-none"
          style={{ width: "100%", position: "relative" }}
        >
          <img
            src={icon}
            alt={`header ${label} icon`}
            style={{ width: "1.9rem", height: "1.9rem" }}
            className="header-icons"
          />
          {/* badge */}
          {badgeCount > 0 && (
            <span
              className="icon-badge"
              aria-label={`${badgeCount} items in cart`}
            >
              {badgeCount > 99 ? "99+" : badgeCount}
            </span>
          )}
          <p
            className="m-0 text-uppercase"
            style={{ fontSize: "0.8rem", letterSpacing: "1px", color: color }}
          >
            {label}
          </p>
        </Link>
      </div>
    </>
  );
}

export default NavIconsItems;
