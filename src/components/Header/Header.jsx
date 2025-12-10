import TopNotificationBar from "../TopNotificationBar/TopNotificationBar";
import Navbar from "../Navbar/Navbar";

function Header() {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 1000,
        backgroundColor: "white",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
      }}
    >
      <TopNotificationBar />
      <Navbar />
    </div>
  );
}

export default Header;
