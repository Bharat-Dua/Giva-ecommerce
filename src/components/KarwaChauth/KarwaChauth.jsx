import React from "react";
import "./KarwaChauth.css";

// images

import KarwaChauthCoupleImage from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/karwaChauthImages/imgi_83_D1.webp";

import KarwaChauthWomenImage from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/karwaChauthImages/imgi_84_D2.webp";

import KarwaChauthMenImage from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/karwaChauthImages/imgi_85_D3.webp";

function KarwaChauth() {
  return (
    <div className="container">
      <div className="karwaChauthImagesContainer d-flex">
        {/* first child - karwa chauth couple image */}
        <div className="cell karwaChauth_couple-image">
          <img
            src={KarwaChauthCoupleImage}
            alt="karwachauthimage"
            className="img-fluid rounded"
            style={{
              width: "100%",
              height: "auto",
              objectFit: "cover",
              maxWidth: "100%",
            }}
          />
        </div>
        {/* second child - karea chauth women image */}
        <div className="cell KarwaChauth_womenImage">
          <img
            src={KarwaChauthWomenImage}
            alt="KarwaChauthwomenImage"
            className="img-fluid rounded"
            style={{
              width: "100%",
              height: "auto",
              objectFit: "cover",
              maxWidth: "100%",
            }}
          />
        </div>
        {/* third child - karea chauth men image */}

        <div className="cell KarwaChauth_menImage">
          <img
            src={KarwaChauthMenImage}
            alt="KarwaChauthMenImage"
            className="img-fluid rounded"
            style={{
              width: "100%",
              height: "auto",
              objectFit: "cover",
              maxWidth: "100%",
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default KarwaChauth;
