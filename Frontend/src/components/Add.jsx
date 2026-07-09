import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addItemToDb, setSelectedItem } from "../Redux/Slice";
import { toast } from "react-toastify";

const Add = ({ isOpen, onClose }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const dispatch = useDispatch();

  // MECHANISM: Collects form data, ships it over HTTP to your Express server, and updates Redux
  const onSubmit = async (data) => {
    try {
      // 1. Dispatch the form directly to our MongoDB async thunk pipeline
      // unwrap() extracts the raw saved data package returned by the database server
      const savedRecord = await dispatch(addItemToDb(data)).unwrap();
      
      // 2. Select the fresh item using its newly generated database ID configuration
      dispatch(setSelectedItem(savedRecord));
      
      toast.success("Successfully added new credential!");
      reset();
      onClose();
    } catch (error) {
      toast.error("Failed to connect to database server.");
    }
  };

  // If the modal isn't toggled active, don't paint it onto the DOM
  if (!isOpen) {
    return null;
  }
  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black/60 backdrop-blur-[1px]">
      {/* Modal Card Frame */}
      <div className="bg-[#090d16] text-white w-full max-w-lg rounded-xl p-5! border border-gray-800 shadow-2xl relative">
        {/* Close Button X */}
        <button
          onClick={onClose}
          className="absolute top-7 right-6 text-gray-500 hover:text-white transition-colors cursor-pointer">
          <FontAwesomeIcon icon={faTimes} className="text-xl" />
        </button>

        {/* Header Block */}
        <div className="mb-6!">
          <h2 className="text-2xl font-semibold tracking-wide">Add New Item</h2>
          <p className="text-gray-500 text-sm">
            Save a new password to your vault.
          </p>
        </div>
        {/*INPUTS */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-5! flex flex-col">
            <span className="text-gray-400 text-[14px] font-medium">NAME</span>
            <input
              type="text"
              {...register("name", {
                required: { value: true, message: `*This field is required.` },
              })}
              className="bg-[#161B24] h-9 w-full rounded-lg text-white font-mono placeholder:text-gray-500 border-none outline-none"
              style={{ padding: "0px 10px" }}
              placeholder="e.g. Twitter"
            />
            {errors.name && (
              <div className="text-red-500 font-light text-[14px]">
                {errors.name.message}
              </div>
            )}
          </div>
          <div className="mb-5! flex flex-col">
            <span className="text-gray-400 text-[14px] font-medium">
              USERNAME
            </span>
            <input
              type="text"
              {...register("username", {
                required: { value: true, message: `*This field is required.` },
              })}
              className="bg-[#161B24] h-9 w-full rounded-lg text-white font-mono placeholder:text-gray-500 border-none outline-none"
              style={{ padding: "0px 10px" }}
              placeholder="e.g. alexmorgan@123"
            />
            {errors.username && (
              <div className="text-red-500 font-light text-[14px]">
                {errors.username.message}
              </div>
            )}
          </div>
          <div className="mb-5! flex flex-col">
            <span className="text-gray-400 text-[14px] font-medium">
              PASSWORD
            </span>
            <input
              type="text"
              {...register("password", {
                required: { value: true, message: `*This field is required.` },
              })}
              className="bg-[#161B24] h-9 w-full rounded-lg text-white font-mono placeholder:text-gray-500 border-none outline-none"
              style={{ padding: "0px 10px" }}
              placeholder="You can also generate one"
            />
            {errors.password && (
              <div className="text-red-500 font-light text-[14px]">
                {errors.password.message}
              </div>
            )}
          </div>

          <div className="mb-5! flex flex-col">
            <span className="text-gray-400 text-[14px] font-medium">
              WEBSITE
            </span>
            <input
              type="text"
              {...register("website", {
                required: { value: true, message: `*This field is required.` },
              })}
              className="bg-[#161B24] h-9 w-full rounded-lg text-white font-mono placeholder:text-gray-500 border-none outline-none"
              style={{ padding: "0px 10px" }}
              placeholder="example.com"
            />
            {errors.website && (
              <div className="text-red-500 font-light text-[14px]">
                {errors.website.message}
              </div>
            )}
          </div>
          <div>
            <span className="text-gray-400 text-[14px] font-medium">
              CATEGORY
            </span>
            <select
              className="bg-[#161B24] w-full mb-6! h-9 rounded-lg px-2! hover:border-2 border-[#11AD32]"
              {...register("category")}>
              <option>Social</option>
              <option>Banking</option>
              <option>Work</option>
              <option>Personal</option>
            </select>
          </div>

          {/* Form Actions Footer */}
          <div className="flex justify-end">
            <input
              disabled={isSubmitting}
              type="submit"
              value={isSubmitting ? "Saving..." : "Save Item"}
              className="bg-[#11AD32] hover:bg-[#0b6c20] hover:scale-105 text-[#090d16] font-bold p-3! rounded-lg transition-all duration-200 cursor-pointer text-sm"></input>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Add;
