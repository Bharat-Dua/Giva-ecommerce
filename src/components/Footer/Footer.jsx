import React from "react";
import "./Footer.css";

// download app image
import downloadAppImage from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Footer_images/imgi_168_Download_App.jpg";
//  payment images
import americanExpress from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Footer_payment-images/imgi_482_default.svg";
import secondImage from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Footer_payment-images/imgi_483_default.svg";
import discoverImage from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Footer_payment-images/imgi_484_default.svg";
import maestroImage from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Footer_payment-images/imgi_485_default.svg";
import masterCardImage from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Footer_payment-images/imgi_486_default.svg";
import rupayImage from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Footer_payment-images/imgi_487_default.svg";
import visaImage from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Footer_payment-images/imgi_488_default.svg";

// channel partner images

import amazonImage from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Footer_images/imgi_169_amazon.jpg";
import myntra from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Footer_images/imgi_170_myntra.jpg";
import shopperStop from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Footer_images/imgi_171_shopperStop.jpg";
import trends from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Footer_images/imgi_172_trends.jpg";
import ajio from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Footer_images/imgi_173_ajio.jpg";
import eternz from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Footer_images/imgi_174_eternz.png";
import pantaloons from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Footer_images/imgi_175_pantaloons.jpg";
import nykaa_fashion from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Footer_images/imgi_176_nykaa fashion.jpg";
import flipkart from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Footer_images/imgi_177_flipkart.jpg";
import fnp from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Footer_images/imgi_178_fnp.jpg";
import nykaa from "../../assests/images/Buy Gold & Lab Grown Diamond Jewellery _ Silver Jewellery – GIVA/Footer_images/imgi_179_nykaa.jpg";
import FooterRelatedSearches from "../FooterRelatedSearches/FooterRelatedSearches";

const channelPartnerImagesArray = [
  amazonImage,
  myntra,
  shopperStop,
  trends,
  ajio,
  eternz,
  pantaloons,
  nykaa_fashion,
  flipkart,
  fnp,
  nykaa,
];

const paymentImages = [
  { src: americanExpress, name: "American Express" },
  { src: secondImage, name: "Second" },
  { src: discoverImage, name: "Discover" },
  { src: maestroImage, name: "Maestro" },
  { src: masterCardImage, name: "MasterCard" },
  { src: rupayImage, name: "Rupay" },
  { src: visaImage, name: "Visa" },
];

function Footer() {
  return (
    <div className="footer-container" style={{ backgroundColor: "#f0f0f0" }}>
      <div className="container pt-5">
        <div className="quickLink-info-contactUsContainer d-flex justify-content-around">
          <div className="quickLinkColumnContainer">
            <h3>Quick links</h3>
            <ul>
              <li>Customer Reviews</li>
              <li>Our Blogs</li>
              <li>Store Locator</li>
              <li>About Us</li>
              <li>Join Us</li>
              <li>GIVA Gift Cards</li>
            </ul>
          </div>
          <div className="infoColumnContainer">
            <h3>Info</h3>
            <ul>
              <li>Shipping & Returns</li>
              <li>Privacy Policy</li>
              <li>International Shipping</li>
              <li>FAQs & Support</li>
              <li>Terms of Service</li>
            </ul>
          </div>
          <div className="contactUsColumnContainer">
            <h3>Contact us</h3>
            <ul>
              <li>BIS : HM/C - 6290031216</li>
              <li>
                For any suggestions, queries or complaints please contact us:
              </li>
              <li>Indiejewel Fashions Private Limited</li>
              <li>
                Third Floor, Magnum Vista, Raghuvanahalli, Bangalore 560062
              </li>
              <li>- Raise a ticket</li>
              <li>- 9228837724 (10 AM to 6:30 PM)</li>
              <li>- Chat with us</li>
            </ul>
          </div>
        </div>
        <div className="subscribe_Email-social_Links-Container d-flex align-items-center justify-content-between px-5 mb-5">
          {/* Email Section */}
          <div className="subscribe_Email_container">
            <p className="subscribe_Email-para">
              Subscribe for exclusive offers and updates!
            </p>
            <form className="subscribe_Email_input-container">
              <div className="input-with-button">
                <input
                  type="email"
                  placeholder="Email"
                  aria-label="Email"
                  required
                />
                <button
                  type="submit"
                  className="email_submit_button"
                  name="commit"
                  id="Subscribe"
                  aria-label="Subscribe"
                >
                  <svg
                    viewBox="0 0 14 10"
                    fill="none"
                    aria-hidden="true"
                    focusable="false"
                    className="icon icon-arrow"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M8.537.808a.5.5 0 01.817-.162l4 4a.5.5 0 010 .708l-4 4a.5.5 0 11-.708-.708L11.793 5.5H1a.5.5 0 010-1h10.793L8.646 1.354a.5.5 0 01-.109-.546z"
                      fill="currentColor"
                    />
                  </svg>
                </button>
              </div>
            </form>
          </div>

          {/* Social Icons */}
          <div className="social_icons-container">
            <ul className="social_icons-list">
              {/* Facebook */}
              <li>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <svg
                    aria-hidden="true"
                    focusable="false"
                    className="icon icon-facebook"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fill="currentColor"
                      d="M18 10.049C18 5.603 14.419 2 10 2c-4.419 0-8 3.603-8 8.049C2 14.067 4.925 17.396 8.75 18v-5.624H6.719v-2.328h2.03V8.275c0-2.017 1.195-3.132 3.023-3.132.874 0 1.79.158 1.79.158v1.98h-1.009c-.994 0-1.303.621-1.303 1.258v1.51h2.219l-.355 2.326H11.25V18c3.825-.604 6.75-3.933 6.75-7.951Z"
                    ></path>
                  </svg>
                </a>
              </li>

              {/* Instagram */}
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <svg
                    aria-hidden="true"
                    focusable="false"
                    className="icon icon-instagram"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fill="currentColor"
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                      d="M13.23 3.492c-.84-.037-1.096-.046-3.23-.046-2.144 0-2.39.01-3.238.055-.776.027-1.195.164-1.487.273a2.43 2.43 0 0 0-.912.593 2.486 2.486 0 0 0-.602.922c-.11.282-.238.702-.274 1.486-.046.84-.046 1.095-.046 3.23 0 2.134.01 2.39.046 3.229.004.51.097 1.016.274 1.495.145.365.319.639.602.913.282.282.538.456.92.602.474.176.974.268 1.479.273.848.046 1.103.046 3.238.046 2.134 0 2.39-.01 3.23-.046.784-.036 1.203-.164 1.486-.273.374-.146.648-.329.921-.602.283-.283.447-.548.602-.922.177-.476.27-.979.274-1.486.037-.84.046-1.095.046-3.23 0-2.134-.01-2.39-.055-3.229-.027-.784-.164-1.204-.274-1.495a2.43 2.43 0 0 0-.593-.913 2.604 2.604 0 0 0-.92-.602c-.284-.11-.703-.237-1.488-.273Z"
                    ></path>
                  </svg>
                </a>
              </li>

              {/* YouTube */}
              <li>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                >
                  <svg
                    aria-hidden="true"
                    focusable="false"
                    className="icon icon-youtube"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fill="currentColor"
                      d="M18.16 5.87c.34 1.309.34 4.08.34 4.08s0 2.771-.34 4.08a2.125 2.125 0 0 1-1.53 1.53c-1.309.34-6.63.34-6.63.34s-5.321 0-6.63-.34a2.125 2.125 0 0 1-1.53-1.53c-.34-1.309-.34-4.08-.34-4.08s0-2.771.34-4.08a2.173 2.173 0 0 1 1.53-1.53C4.679 4 10 4 10 4s5.321 0 6.63.34a2.173 2.173 0 0 1 1.53 1.53ZM8.3 12.5l4.42-2.55L8.3 7.4v5.1Z"
                    ></path>
                  </svg>
                </a>
              </li>

              {/* LinkedIn */}
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="icon icon-linkedin"
                  >
                    <path
                      fill="currentColor"
                      d="M15.8333 0H4.16667C3.0616 0 2.00179 0.438987 1.22039 1.22039C0.438987 2.00179 0 3.0616 0 4.16667L0 15.8333C0 16.3805 0.107774 16.9223 0.317169 17.4278C0.526563 17.9334 0.833478 18.3927 1.22039 18.7796C2.00179 19.561 3.0616 20 4.16667 20H15.8333C16.3805 20 16.9223 19.8922 17.4278 19.6828C17.9334 19.4734 18.3927 19.1665 18.7796 18.7796C19.1665 18.3927 19.4734 17.9334 19.6828 17.4278C19.8922 16.9223 20 16.3805 20 15.8333V4.16667C20 3.61949 19.8922 3.07768 19.6828 2.57215C19.4734 2.06663 19.1665 1.6073 18.7796 1.22039C18.3927 0.833478 17.9334 0.526563 17.4278 0.317169C16.9223 0.107774 16.3805 0 15.8333 0Z"
                    ></path>
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="download_app_channel_partner-container d-flex justify-content-between px-5 mb-5">
          <div className="download_app-container text-center px-3 py-3 rounded-4">
            <h4 className="download_app-heading">Download the GIVA App</h4>
            <p className="download_app-number">(8M+ Downloads | 4.4⭐)</p>
            <img
              src={downloadAppImage}
              alt="download giva app"
              className="download_app-image"
            />
            <p className="cashbackOnOrder">
              Get <span className="cashbackDiscount-text">5% cashback </span> on
              every order!
            </p>
          </div>
          <div className="channel_partner-container">
            <h3 className="channel_partner-heading">Channel Partners</h3>
            <div className="channel_partner-image-container">
              <div className="channel_partner-image-first_row d-flex mb-2 gap-2">
                {channelPartnerImagesArray.slice(0, 6).map((img, index) => (
                  <div key={index} className="">
                    <img
                      src={img}
                      alt={`channel-partner-${index}`}
                      className="img-fluid channel-partner-img"
                    />
                  </div>
                ))}
              </div>
              <div className="channel_partner-image-second_row d-flex  gap-2">
                {channelPartnerImagesArray
                  .slice(6, channelPartnerImagesArray.length)
                  .map((img, index) => (
                    <div key={index} className="">
                      <img
                        src={img}
                        alt={`channel-partner-${index}`}
                        className="img-fluid channel-partner-img"
                      />
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
        <div className="payment_method_images-container d-flex justify-content-center align-items-center gap-2">
          {paymentImages.map((img, idx) => (
            <div key={idx}>
              <img
                src={img.src}
                alt={img.name}
                className="img-fluid"
                style={{ maxHeight: "40px" }}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="footer__content-bottom-wrapper page-width">
        <div className="footer__copyright caption">
          <small className="copyright__content ps-5">
            © 2025,{" "}
            <a href="/" title="">
              GIVA Jewellery
            </a>
          </small>
        </div>
      </div>
      <FooterRelatedSearches />
    </div>
  );
}

export default Footer;
