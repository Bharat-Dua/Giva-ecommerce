// import React,{useState,useEffect} from "react";
// import DropDownItemWithSub from "./DropDownItemWithSub";
// import DropDownItemWithSubCategoryHeading from "./DropDownItemWithSubCategoryHeading";

// function DropdownMenu() {
//   return (
//     <ul className="dropdown-menu">
//       <li>
//         <a href="#" className="dropdown-item">
//           All
//         </a>
//       </li>
//       <DropDownItemWithSub label="Rings">
//         <li>
//           <a href="#" className="dropdown-item">
//             All Rings
//           </a>
//         </li>
//         <li>
//           <DropDownItemWithSubCategoryHeading label={"Shop by Price"} />
//         </li>
//         <li>
//           <a href="#" className="dropdown-item">
//             Under 1500
//           </a>
//         </li>
//         <li>
//           <a href="#" className="dropdown-item">
//             1500 to 3000
//           </a>
//         </li>
//         <li>
//           <a href="#" className="dropdown-item">
//             3000 to 5000
//           </a>
//         </li>
//         <li>
//           <a href="#" className="dropdown-item">
//             Above 5000
//           </a>
//         </li>
//         <li>
//           <DropDownItemWithSubCategoryHeading label={"Shop by Metal"} />
//         </li>
//         <li>
//           <a href="#" className="dropdown-item">
//             925 Silver
//           </a>
//         </li>
//         <li>
//           <a href="#" className="dropdown-item">
//             Pure Gold
//           </a>
//         </li>
//         <li>
//           <DropDownItemWithSubCategoryHeading label={"Shop by Colour"} />
//         </li>
//         <li>
//           <a href="#" className="dropdown-item">
//             Silver
//           </a>
//         </li>
//         <li>
//           <a href="#" className="dropdown-item">
//             Gold Plated
//           </a>
//         </li>
//         <li>
//           <a href="#" className="dropdown-item">
//             Rose Gold
//           </a>
//         </li>
//         <li>
//           <a href="#" className="dropdown-item">
//             Oxidised
//           </a>
//         </li>
//         <li>
//           <DropDownItemWithSubCategoryHeading label={"Shop by Style"} />
//         </li>
//         <li>
//           <a href="#" className="dropdown-item">
//             Everyday
//           </a>
//         </li>
//         <li>
//           <a href="#" className="dropdown-item">
//             Office
//           </a>
//         </li>
//         <li>
//           <a href="#" className="dropdown-item">
//             Pary
//           </a>
//         </li>
//       </DropDownItemWithSub>
//       <DropDownItemWithSub label="Necklaces">
//         <li>
//           <a href="#" className="dropdown-item">
//             Silver
//           </a>
//         </li>
//         <li>
//           <a href="#" className="dropdown-item">
//             Gold
//           </a>
//         </li>
//       </DropDownItemWithSub>
//     </ul>
//   );
// }

// export default DropdownMenu;

// export default function DropdownMenu({ parentId, data }) {
//   const children = data.filter((i) => i.parentId === parentId);

// hide the container if there are no children (keeps markup tidy)
//   if (!children.length) return null;

//   return (
//     <ul className="dropdown-menu">
//       {children.map((child) => {
//         const hasChildren = data.some((d) => d.parentId === child.id);
//         return hasChildren ? (
//           <DropDownItemWithSub key={child.id} item={child} data={data} />
//         ) : (
//           <li key={child.id}>
//             <a href="#" className="dropdown-item">
//               {child.name}
//             </a>
//           </li>
//         );
//       })}
//     </ul>
//   );
// }

// import React, { useState, useEffect } from "react";

/**
 * Renders a two-column dropdown:
 * - Left column: list of children of parentId
 * - Right column: list of children for the currently hovered left item
 */

// import React, { useEffect, useMemo, useState } from "react";

/**
 * Two-column mega menu:
 * - left: items where item.parentId === parentId
 * - right: for currently hovered left item: show its children grouped under headings
 */
// export default function DropdownMenu({ parentId, data, open }) {
//   // ensure data is an array (defensive)
//   const source = Array.isArray(data) ? data : [];

//   // Memoize leftItems so it's stable across renders and cheap to compare in deps
//   const leftItems = useMemo(
//     () => source.filter((i) => i.parentId === parentId),
//     [source, parentId]
//   );

//   // Hooks must run unconditionally and in the same order.
//   // Initialize selectedLeftId safely (optional chaining).
//   const [selectedLeftId, setSelectedLeftId] = useState(
//     () => leftItems[0]?.id ?? null
//   );

//   // Reset selectedLeftId when leftItems change or when menu opens / parentId changes.
//   // We include `leftItems` in deps to satisfy eslint; leftItems is stable because of useMemo.
//   useEffect(() => {
//     setSelectedLeftId(leftItems[0]?.id ?? null);
//   }, [leftItems, parentId, open]);

//   // Memoize right headings (children of currently selected left)
//   const rightHeadings = useMemo(
//     () => source.filter((i) => i.parentId === selectedLeftId),
//     [source, selectedLeftId]
//   );

//   if (!leftItems.length) return null;

//   return (
//     <div
//       className="dropdown-menu mega-menu"
//       style={{ display: open ? "flex" : "none", padding: 0 }}
//     >
//       {/* LEFT */}
//       <div className="mega-left">
//         <ul className="mega-left-list">
//           {leftItems.map((li) => {
//             const active = li.id === selectedLeftId;
//             return (
//               <li
//                 key={li.id}
//                 className={`mega-left-item ${active ? "active" : ""}`}
//                 onMouseEnter={() => setSelectedLeftId(li.id)}
//               >
//                 <a href="#" className="dropdown-item">
//                   {li.name}
//                 </a>
//               </li>
//             );
//           })}
//         </ul>
//       </div>

//       {/* RIGHT */}
//       <div className="mega-right">
//         {rightHeadings.length ? (
//           <div className="mega-groups">
//             {rightHeadings.map((group) => {
//               const children = source.filter((d) => d.parentId === group.id);
//               return (
//                 <div key={group.id} className="mega-group">
//                   {/* Heading (bold) */}
//                   <a href="#" className="mega-group-heading">
//                     {group.name}
//                   </a>

//                   {/* children of the heading, if any */}
//                   {children.length > 0 && (
//                     <ul className="mega-group-items">
//                       {children.map((ci) => (
//                         <li key={ci.id}>
//                           <a href="#" className="dropdown-item">
//                             {ci.name}
//                           </a>
//                         </li>
//                       ))}
//                     </ul>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         ) : (
//           <div className="mega-right-empty">
//             <p style={{ margin: "1rem 0" }}>No items</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useMemo, useState } from "react";

/**
 * DropdownMenu with right-side flyout (updated):
 * - left panel shows children of the parentId
 * - flyout panel only renders if the selected left item HAS children
 * - color accents only apply to left items that have children (class "has-sub")
 */
export default function DropdownMenu({ parentId, data, open }) {
  const source = Array.isArray(data) ? data : [];

  // leftItems: direct children of the top-level nav item
  const leftItems = useMemo(
    () => source.filter((i) => i.parentId === parentId),
    [source, parentId]
  );

  // selected left item id (stable init)
  const [selectedLeftId, setSelectedLeftId] = useState(() => leftItems[0]?.id ?? null);

  useEffect(() => {
    // reset to first child when parent menu changes or opens
    setSelectedLeftId(leftItems[0]?.id ?? null);
  }, [leftItems.length, parentId, open]);

  // groups for the currently selected left item (children of selectedLeftId)
  const flyoutGroups = useMemo(
    () => source.filter((i) => i.parentId === selectedLeftId),
    [source, selectedLeftId]
  );
  if (!leftItems.length) return null; // nothing to show at all


  return (
    <div
      className="dropdown-wrapper flyout-wrapper"
      style={{ display: open ? "flex" : "none" }}
      role="menu"
      aria-hidden={!open}
    >
      {/* LEFT PANEL */}
      <div className="left-panel">
        <ul className="left-list">
          {leftItems.map((li) => {
            const active = li.id === selectedLeftId;
            const hasChildren = source.some((d) => d.parentId === li.id);
            // only add has-sub class when item actually has children
            return (
              <li
                key={li.id}
                className={`left-item ${active ? "active" : ""} ${hasChildren ? "has-sub" : ""}`}
                onMouseEnter={() => setSelectedLeftId(li.id)}
              >
                <a href={li.url || "#"} className="dropdown-item">
                  <span className="dropdown-text">{li.name}</span>
                  {hasChildren && <span className="child-arrow small" aria-hidden="true">▸</span>}
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* RIGHT FLYOUT PANEL: only render if selected left item has groups */}
      {flyoutGroups.length > 0 && (
        <div className="flyout-panel" role="presentation">
          <div className="flyout-inner">
            {flyoutGroups.map((group) => {
              const children = source.filter((d) => d.parentId === group.id);
              return (
                <div className="flyout-group" key={group.id}>
                  <a href={group.url || "#"} className="flyout-heading">
                    {group.name}
                  </a>

                  {children.length > 0 && (
                    <ul className="flyout-items">
                      {children.map((ci, idx) => (
                        <li key={ci.id} className={idx === children.length - 1 ? "last" : ""}>
                          <a href={ci.url || "#"} className="dropdown-item">
                            {ci.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

