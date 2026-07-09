import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setSelectedCategory } from "../Redux/Slice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faVault, faAnglesRight } from "@fortawesome/free-solid-svg-icons"; // 1. Import the icons

const Sidebar = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.vault.items) || [];
  const selectedCategory = useSelector((state) => state.vault.selectedCategory);

  const totalCount = items.length;
  const favoritesCount = items.filter((item) => item.isFavorite).length;
  const socialCount = items.filter(
    (item) => item.category?.toLowerCase() === "social",
  ).length;
  const bankingCount = items.filter(
    (item) => item.category?.toLowerCase() === "banking",
  ).length;
  const workCount = items.filter(
    (item) => item.category?.toLowerCase() === "work",
  ).length;
  const personalCount = items.filter(
    (item) => item.category?.toLowerCase() === "personal",
  ).length;

  const categories = [
    { name: "All Items", count: totalCount },
    { name: "Favorites", count: favoritesCount },
    { name: "Social", count: socialCount },
    { name: "Banking", count: bankingCount },
    { name: "Work", count: workCount },
    { name: "Personal", count: personalCount },
  ];

  return (
    <div className="border border-gray-700 bg-[#090d16] h-[calc(100vh-3.5rem)] w-61">
      <p className="text-gray-400 text-[13px] font-bold m-4!">CATEGORIES</p>
      <div className="flex flex-col gap-1 px-2!">
        {" "}
        {/* Added slight horizontal padding to layout container */}
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.name;

          return (
            <div
              key={cat.name}
              onClick={() => dispatch(setSelectedCategory(cat.name))}
              className={`flex justify-between items-center px-3! py-1.5! rounded-lg cursor-pointer transition-all text-lg ${
                isActive
                  ? "bg-green-950/40 text-green-500 border border-green-900/30 font-medium"
                  : "hover:bg-gray-900 text-gray-400 hover:text-white"
              }`}>
              {/* 2. Left flex box containing dynamic list indicator icon and category name */}
              <div className="flex items-center gap-3">
                <FontAwesomeIcon
                  icon={isActive ? faAnglesRight : faVault}
                  className={`transition-all duration-200 ${
                    isActive
                      ? "text-green-500 text-sm"
                      : "text-gray-600 text-lg" // Smaller size for the list bullets so they sit cleanly
                  }`}
                />
                <span>{cat.name}</span>
              </div>

              {/* Counter badge on the right side */}
              <span
                className={`text-xs font-mono ${isActive ? "text-green-500" : "text-gray-600"}`}>
                {cat.count}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Sidebar;
