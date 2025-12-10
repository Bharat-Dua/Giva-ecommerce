import React from "react";
import "./TopNotificationBar.css";

function TopNotificationBar() {
  return (
    // Add a dedicated class for styling
    <div className="top-notification-bar text-center py-1">
      <a href="#" className="notification-link">
        Diwali Sale is LIVE!
      </a>
    </div>
  );
}

export default TopNotificationBar;
