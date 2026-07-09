import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setSelectedItem, setSelectedCategory } from "../Redux/Slice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faStar,
  faAngleRight,
  faLock,
} from "@fortawesome/free-solid-svg-icons";

const Items = () => {
  const dispatch = useDispatch();

  // Safeguard array fetches with fallback default assignments
  const items = useSelector((state) => state.vault.items) || [];
  const selectedItem = useSelector((state) => state.vault.selectedItem);
  const searchTerm = useSelector((state) => state.vault.searchTerm) || "";
  const selectedCategory = useSelector((state) => state.vault.selectedCategory) || "";

  const filteredItems = items
    .filter((item) => {
      // If "All Items" is selected, let every single card pass through
      if (selectedCategory === "All Items") return true;
      
      // If "Favorites" is selected, check your item's favorited boolean
      if (selectedCategory === "Favorites") return item.isFavorite;
      
      // Otherwise, compare the item's stored category directly to the active tab string
      return item.category?.toLowerCase() === selectedCategory.toLowerCase();
    })
    .filter((item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

  // Prioritize starred items safely
  const sortedItems = [...filteredItems].sort((a, b) => {
    return (b.isFavorite ? 1 : 0) - (a.isFavorite ? 1 : 0);
  });

  // FIX: Every React component must have a top-level return statement!
  return (
    <div className="border border-gray-700 bg-[#090d16] w-80 min-h-screen">
      {/* Header Item Counter */}
      <div className="p-2! border border-gray-700 text-white font-medium">
        {items.length} {items.length === 1 ? "item" : "items"}
      </div>

      {/* FIX: Map over sortedItems exactly ONCE inside the JSX block */}
      {sortedItems.map((item, index) => {
        const isSelected = selectedItem && selectedItem._id === item._id;

        return (
          <div
            key={item._id}
            onClick={() => dispatch(setSelectedItem(item))}
            className={`w-full flex flex-row justify-between items-center p-2! border-b border-gray-700 cursor-pointer transition-colors ${
              isSelected ? "bg-gray-800/60" : "hover:bg-gray-900"
            }`}
          >
            <div className="flex items-center gap-2 text-white">
              <FontAwesomeIcon
                icon={faLock}
                className="text-lg bg-gray-900 text-gray-400 w-4 p-2! rounded-lg"
              />

              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <span className="text-xl">{item.name}</span>
                  <FontAwesomeIcon
                    icon={faStar}
                    className={`text-[11px] mt-1! transition-colors ${
                      item.isFavorite ? "text-yellow-400 opacity-100" : "text-gray-600 opacity-0"
                    }`}
                  />
                </div>
                <span className="text-gray-400 text-[12px]">
                  {item.username}
                </span>
              </div>
            </div>

            <div>
              <FontAwesomeIcon
                icon={faAngleRight}
                className="text-lg text-white"
              />
            </div>
          </div>
        );
      })}

      {items.length > 0 && filteredItems.length === 0 && (
        <div className="text-gray-500 text-center p-5 text-sm italic">
          No matches found for "{searchTerm}"
        </div>
      )}

      {/* Empty Vault State Notice */}
      {items.length === 0 && (
        <div className="text-gray-500 text-center p-5 text-sm">
          No items in vault. Click "New" to add one!
        </div>
      )}
    </div>
  );
};

export default Items;