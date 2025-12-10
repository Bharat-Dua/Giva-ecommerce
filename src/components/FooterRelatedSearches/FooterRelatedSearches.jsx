import React from "react";
import "./FooterRelatedSearches.css";
// footer related searches data

const footerRelatedSearchesDataArray = [
  {
    heading: "Popular Searches",
    relatedData: [
      "Anklet",
      "Rings",
      "Earrings",
      "Mangalsutra",
      "Mangalsutra Bracelet",
      "Bangles",
      "Bracelets",
      "Pendants",
      "Necklaces",
      "Chains",
      "Nose Pin",
      "Nose Ring",
      "Toe Rings",
      "Everyday Jewellery",
      "Jewellery Set",
      "Spiritual Jewellery",
      "Gemstone",
    ],
  },
  {
    heading: "Jewellery",
    relatedData: [
      "Gold Jewellery",
      "Lab Grown Diamond",
      "Silver Jewellery",
      "Rose Gold Jewellery",
      "Gold Plated Jewellery",
    ],
  },
  {
    heading: "Gold Jewellery",
    relatedData: [
      "Gold",
      "Gold Rings",
      "Gold Earrings",
      "Gold Pendant",
      "Gold Mangalsutra",
      "Gold Nose Pin",
      "Gold Bracelet",
      "Gold Necklace",
      "14K Gold",
      "18K Gold",
      "Gold Jewellery under 10000",
      "Gold Jewellery under 20000",
      "Premium Jewellery",
      "Luxury Jewellery",
    ],
  },
  {
    heading: "Silver Jewellery",
    relatedData: [
      "925 Sterling Silver",
      "Silver Anklets",
      "Silver Coin",
      "Silver Bracelet",
      "Silver Chain",
      "Silver Pendant",
      "Silver Ring",
      "Silver Earrings",
      "Silver Jewellery for Men",
      "Kids Silver Jewellery",
      "Silver Nose Pin",
      "Personalised Jewellery",
      "Silver Jewellery Under 5000",
      "Silver Jewellery Under 2000",
    ],
  },
  {
    heading: "Gifts for Men",
    relatedData: [
      "Ring For Men",
      "Earrings For Men",
      "Bracelet For Men",
      "Chain For Men",
    ],
  },
  {
    heading: "Gifts for Women",
    relatedData: [
      "Rings For Women",
      "Silver Ring For Women",
      "Gold Ring For Women",
      "Rose Gold Ring",
      "Earrings For Women",
      "Bracelet For Women",
      "Bangles For Women",
      "Pendants For Women",
      "Necklace For Women",
      "Toe Ring",
      "Charm Bracelet",
    ],
  },
  {
    heading: "Gift for Kids",
    relatedData: ["Kids Jewellery", "Kids Earrings", "Kids Bracelet"],
  },
  {
    heading: "Gift Ideas",
    relatedData: [
      "Pooja Essentials",
      "Silver Coins",
      "Perfume",
      "Candles",
      "Proposal Box",
      "Personalised Box",
      "Gift under 1000",
    ],
  },
  {
    heading: "Jewellery by Occasion",
    relatedData: [
      "Engagement",
      "Birthday",
      "Wedding",
      "Anniversary",
      "Baby Shower",
      "Baby Naming",
      "Griha Pravesh",
    ],
  },
  {
    heading: "Jewellery by Festival",
    relatedData: [
      "Akshaya Tritiya",
      "Valentine Day",
      "Mothers Day",
      "Fathers Day",
      "Friendship Day",
      "Karwa Chauth",
      "Diwali",
      "Raksha Bandhan",
      "Bhaidooj",
      "Eid",
      "Navratri",
      "Durga Puja",
      "Christmas",
    ],
  },
  {
    heading: "Style Everyday",
    relatedData: ["Heer Signature", "Preet", "Sukoon", "Jashn", "Gul"],
  },
];


function FooterRelatedSearches() {
  return (
    <div className="footer_relatedData-container container">
      {footerRelatedSearchesDataArray.map((categoryData, idx) => (
        <div className="mb-3" key={idx}>
          {" "}
          
          <h6 className="footer_relatedData-heading mb-2 fw-bold">
            {categoryData.heading}
          </h6>
          {categoryData.relatedData.map((relData, index) => (
            <span key={relData}>
              <a href="/" className="ps-1">
                {relData}
              </a>
              {index !== categoryData.relatedData.length - 1 && " |"}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export default FooterRelatedSearches;
