import React from "react";
import "./DiwaliCollection.css";

// Import your image
import diwaliImage from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/visit_diwali_collection_image/imgi_107_video1-ezgif.com-optimize_2.gif";

function DiwaliCollection() {
  return (
    <div className="container-fluid d-flex justify-content-center align-items-center pb-3 mb-3">
      <img src={diwaliImage} alt="Diwali Collection" className="img-fluid" />
    </div>
  );
}

export default DiwaliCollection;
