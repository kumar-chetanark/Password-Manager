import React from "react";
import Generator from "./Generator";
import New from "./New";
import { useSelector, useDispatch } from "react-redux";
import { setSearchTerm } from "../Redux/Slice";

const Navbar = () => {

const dispatch = useDispatch();
  const searchTerm = useSelector((state) => state.vault.searchTerm);

  return (
    <div className="bg-[#090d16] flex justify-between items-center h-14">
      <div className="flex justify-around w-2xl">
      {/* 1.LOGO */}
      <div className="text-white flex items-center justify-center">
        <div className="w-8">
          <lord-icon
            src="https://cdn.lordicon.com/fgxwhgfp.json"
            trigger="hover"
            stroke={5}
            colors="primary:#11AD32,secondary:#11AD32"
            style={{
              width: "40px",
              height: "40px",
              margin: "-8px",
              position: "relative",
              top: "3px",
            }}></lord-icon>
        </div>
        <h1 className="text-2xl">Vault</h1>
      </div>
      {/* 2) SEARCH */}
      <div
        className="font-mono flex items-center bg-[#161B24] h-9 rounded-lg border-2 border-transparent focus-within:border-[#11AD32]"
        style={{ margin: "10px 0px" }}>
        <div className="bg-[#161B24] h-8 rounded-tl-lg rounded-bl-lg">
          <lord-icon
            src="https://cdn.lordicon.com/xaekjsls.json"
            trigger="hover"
            colors="primary:#6E7687"
            style={{
              width: "20px",
              height: "20px",
              margin: "8px",
            }}></lord-icon>
        </div>
        <input
            type="text"
            onChange={(e) => dispatch(setSearchTerm(e.target.value))}
          className="bg-transparent h-full w-100 rounded-tr-lg rounded-br-lg text-white placeholder:text-gray-500 border-none outline-none"
          style={{ padding: "0px 10px" }}
          placeholder="Search passwords..."
        />
        </div>
      </div>
      <div className="flex justify-around items-center w-60">
      <Generator />
        <New />
        </div>
    </div>
  );
};

export default Navbar;
