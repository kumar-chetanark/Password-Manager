import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";
import {
  deleteItemFromDb,
  setSelectedItem,
  updateItemInDb,
} from "../Redux/Slice";
import { useForm } from "react-hook-form";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTimes,
  faCopy,
  faEye,
  faTrash,
  faStar,
  faEyeSlash,
  faLock,
} from "@fortawesome/free-solid-svg-icons";




const Details = () => {
  const dispatch = useDispatch();
  const selectedItem = useSelector((state) => state.vault.selectedItem);

  const {
    register,
    reset,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleAutoSave = (formData) => {
    // 1. Generate the current date formatted as DD.MM.YY
    const now = new Date();
    const day = String(now.getDate()).padStart(2, "0");
    const month = String(now.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
    const year = String(now.getFullYear()).slice(-2); // Gets last two digits of year (e.g., 26)

    const formattedDate = `${day}.${month}.${year}`;

    // 2. Dispatch form inputs combined with the fresh timestamp

dispatch(
  updateItemInDb({
    ...selectedItem, // Keeps the MongoDB _id intact
    ...formData,
    lastModified: formattedDate,
  }),
);
    toast.info("Changes saved", {
      autoClose: 2000, // Make auto-save toasts disappear faster so they aren't annoying
    });
  };

  const [visibility, setVisibility] = useState(false);

  const copyToClipboard = (text) => {
    if (text) {
      navigator.clipboard.writeText(text);
      (toast.success("Copied to Clipboard"), { autoClose: 1000 });
    }
  };

 const executeDelete = (closeToastFn) => {
  if (!selectedItem) return;
  
  // Fire your Redux action using the item identifier (use .name if your filter runs on name)
  dispatch(deleteItemFromDb(selectedItem._id)); 
  
  // Call the function to close the toast panel
  closeToastFn(); 
  
  // Show a clean success/error notice that slides away normally
  toast.error(`${selectedItem.name} permanently deleted.`, { autoClose: 3000 });
};

  // 2. This creates the custom Toast layout inline when they hit the trash icon
  const handleDeleteClick = () => {
    if (!selectedItem) return;

    // Trigger a custom toast instance
    toast.warn(
      ({ closeToast }) => (
        <div className="flex flex-col gap-2 p-2!">
          <span className="text-xl">
            Delete{" "}
            <span className="">{selectedItem.name}</span>?
          </span>
          <div className="flex gap-2 justify-end mt-1">
            {/* YES ACTION BUTTON */}
            <button
              onClick={() => executeDelete(closeToast)}
              className="px-2! py-0.5! text-md bg-red-600 hover:bg-red-700 rounded text-white font-medium transition-colors">
              Yes
            
            {/* NO ACTION BUTTON */}
            </button>
            <button
              onClick={closeToast}
              className="px-2! py-0.5! text-md bg-gray-700 hover:bg-gray-600 rounded text-white font-medium transition-colors">
              No
            </button>
          </div>
        </div>
      ),
      {
        position: "top-right",
        autoClose: false, // ⚠️ CRITICAL: Prevents the toast from disappearing automatically before they choose!
        closeOnClick: true, // Prevents accidental closing if they miss clicking a button
        draggable: false,
        theme: "dark",
      },
    );
  };
  const imp = () => {
    if (selectedItem) {
      dispatch(
        updateItemInDb({
          ...selectedItem,
          isFavorite: !selectedItem.isFavorite
        })
      );
    }
  };

  const reveal = () => {
    setVisibility(!visibility);
  };

  const watchedUsername = watch("username");
  const watchedPassword = watch("password");
  const watchedWebsite = watch("website");
  const watchedName = watch("name");
  const watchedCategory = watch("category");

  useEffect(() => {
    if (selectedItem) {
      reset({
        username: selectedItem.username || "",
        password: selectedItem.password || "",
        website: selectedItem.website || "",
        name: selectedItem.name || "",
        category: selectedItem.category || "",
      });
    }
  }, [selectedItem, reset]);

  // 1. Safe Guard Fallback: If no card has been clicked yet, show an empty state notice
  if (!selectedItem) {
    return (
      <div className="border border-gray-700 bg-[#090d16] flex-1 flex items-center justify-center text-gray-500">
        <div className="text-center">
          <FontAwesomeIcon
            icon={faLock}
            className="text-4xl mb-3 text-gray-700"
          />
          <p>Select an item from the list to view details</p>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-gray-700 bg-[#090d16] flex-1">
      {/* Navbar */}
      <div className="flex justify-between items-center mb-8! h-18 p-5! border border-gray-700">
        <div className="flex items-center gap-2! text-white">
          <FontAwesomeIcon
            icon={faLock}
            className="text-lg bg-gray-900 text-gray-400 w-4 p-2! rounded-lg"
          />
          <div className="flex flex-col">
            <span className="font-bold text-xl">{watchedName}</span>
            <span className="text-gray-400 text-sm">{watchedWebsite}</span>
          </div>
        </div>
        <div className="flex gap-4! text-gray-400">
          <FontAwesomeIcon
            onClick={imp}
            icon={faStar}
            className={`text-lg cursor-pointer transition-colors ${
              selectedItem.isFavorite
                ? "text-yellow-400"
                : "text-gray-400 hover:text-yellow-400"
            }`}
          />
          <FontAwesomeIcon
            onClick={handleDeleteClick}
            icon={faTrash}
            className="text-lg hover:text-red-500 cursor-pointer"
          />
          <FontAwesomeIcon
            onClick={() => dispatch(setSelectedItem(null))}
            icon={faTimes}
            className="text-lg hover:text-white cursor-pointer"
          />
        </div>
      </div>

      {/* Data Form */}
      <div className="flex flex-col justify-center items-center">
        {/* Username */}
        <div className="mb-8! flex flex-col gap-2">
          <span className="text-gray-400 text-[13px] font-medium">
            USERNAME
          </span>
          <div className="flex items-center border rounded-lg px-2! w-xl border-gray-400">
            <input
              type="text"
              {...register("username", {
                // Keep onBlur inside register options so React Hook Form can manage it
                onBlur: handleSubmit(handleAutoSave),
              })}
              // MOVE onKeyDown out here as a standard input property!
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault(); // Stops form submission/refresh behaviors

                  // Remove focus from the box (which triggers the onBlur save automatically)
                  e.currentTarget.blur();
                }
              }}
              className="bg-[#090d16] h-9 rounded-tl-lg flex-1 rounded-bl-lg text-white font-mono border-none outline-none px-2.5"
            />
            <button
              type="button"
              onClick={() => copyToClipboard(watchedUsername)}
              className="text-[#6b6b6f] bg-[#090d16] hover:text-[#11AD32] rounded-r-lg transition-colors cursor-pointer p-2! h-9"
              title="Copy Username">
              <FontAwesomeIcon icon={faCopy} className="text-lg" />
            </button>
          </div>
        </div>

        {/* Password */}
        <div className="mb-8! flex flex-col gap-2">
          <span className="text-gray-400 text-[13px] font-medium">
            PASSWORD
          </span>
          <div className="flex items-center border rounded-lg px-2! w-xl border-gray-400">
            <input
              type={visibility ? "text" : "password"}
              {...register("password", {
                onBlur: handleSubmit(handleAutoSave),
              })}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  e.currentTarget.blur();
                }
              }}
              className="bg-[#090d16] h-9 rounded-tl-lg flex-1 rounded-bl-lg text-white font-mono border-none outline-none px-2.5"
            />
            <button
              type="button"
              onClick={reveal}
              className="text-[#6b6b6f] bg-[#090d16] hover:text-[#11AD32] transition-colors cursor-pointer p-2! h-9"
              title={visibility ? "Hide Password" : "Show Password"}>
              <FontAwesomeIcon
                icon={visibility ? faEyeSlash : faEye}
                className="text-lg"
              />
            </button>
            <button
              type="button"
              onClick={() => copyToClipboard(watchedPassword)}
              className="text-[#6b6b6f] bg-[#090d16] hover:text-[#11AD32] rounded-tr-lg rounded-br-lg transition-colors cursor-pointer p-2! h-9"
              title="Copy Password">
              <FontAwesomeIcon icon={faCopy} className="text-lg" />
            </button>
          </div>
        </div>

        {/* Website */}
        <div className="mb-5 flex flex-col gap-2">
          <span className="text-gray-400 text-[13px] font-medium">WEBSITE</span>
          <div className="flex items-center border rounded-lg px-2! w-xl border-gray-400">
            <input
              type="text"
              {...register("website", {
                onBlur: handleSubmit(handleAutoSave),
              })}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  e.currentTarget.blur();
                }
              }}
              className="bg-[#090d16] h-9 rounded-tl-lg flex-1 rounded-bl-lg text-white font-mono border-none outline-none px-2.5"
            />
            <button
              type="button"
              onClick={() => copyToClipboard(watchedWebsite)}
              className="text-[#6b6b6f] bg-[#090d16] hover:text-[#11AD32] rounded-r-lg transition-colors cursor-pointer p-2! h-9"
              title="Copy Website">
              <FontAwesomeIcon icon={faCopy} className="text-lg" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col w-xl mx-auto! mt-8! justify-center">
        <div className="flex justify-between text-gray-400 font-mono">
          <span>Category</span>
          <span>Last Modified</span>
        </div>
        <div className="flex justify-between text-white font-mono">
          <span>{watchedCategory}</span>
          <span>{selectedItem?.lastModified || "Not modified yet"}</span>
        </div>
      </div>
    </div>
  );
};

export default Details;
