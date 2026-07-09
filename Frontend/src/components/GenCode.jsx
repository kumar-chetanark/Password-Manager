import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy, faTimes } from "@fortawesome/free-solid-svg-icons";
import { toast } from "react-toastify";

const GenCode = ({ isOpen, onClose }) => {
  // 1. Core States for the Password and Length Slider
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(12);

  // 2. The core generation function scaled with custom inputs
  const generatePassword = (passwordLength) => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*-=_?";
    let out = "";
    for (let i = 0; i < passwordLength; i++) {
      out += chars[Math.floor(Math.random() * chars.length)];
    }
    setPassword(out);
  };

  // Generate an initial password as soon as the modal opens
  useEffect(() => {
    if (isOpen) {
      generatePassword(length);
    }
  }, [isOpen]);

  // Copy-to-clipboard functionality
  const copyToClipboard = (password) => {
      if (password) {
        navigator.clipboard.writeText(password);
        (toast.success("Copied to Clipboard"), { autoClose: 1000 });
      }
    };
  

  // If the modal isn't toggled active, don't paint it onto the DOM
    if (!isOpen) {
        return null;
    }

  return (
    // Backdrop overlay layer
    <div className="fixed inset-0 bg-black/60 backdrop-blur-[1px] flex items-center justify-center z-50">
      
      {/* Modal Card Frame */}
      <div className="bg-[#090d16] text-white w-full max-w-lg rounded-xl p-5! border border-gray-800 shadow-2xl relative">
        
        {/* Close Button X */}
        <button 
          onClick={onClose}
          className="absolute top-7 right-6 text-gray-500 hover:text-white transition-colors cursor-pointer"
        >
          <FontAwesomeIcon icon={faTimes} className="text-xl" />
        </button>

        {/* Header Block */}
        <div className="mb-6!">
          <h2 className="text-2xl font-semibold tracking-wide">Password Generator</h2>
          <p className="text-gray-500 text-sm">Create a strong, random password.</p>
        </div>

        {/* Live Password Output Area */}
        <div className="bg-[#090d16] border border-gray-800 rounded-lg p-4! mb-4! flex items-center justify-between h-13">
          <span className="font-mono text-base tracking-wide select-all text-gray-200 truncate pr-4">
            {password}
          </span>
          <button 
            onClick={copyToClipboard}
            className="text-gray-500 hover:text-[#11AD32] transition-colors cursor-pointer"
            title="Copy Password"
          >
            <FontAwesomeIcon icon={faCopy} className="text-lg" />
          </button>
        </div>

        {/* Range Slider Section */}
        <div className="mb-8!">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-400 font-medium">Length</span>
            <span className="font-mono text-lg font-bold text-gray-200">{length}</span>
          </div>
          
          <input
            type="range"
            min="8"
            max="32"
            value={length}
            onChange={(e) => {
              const newLength = Number(e.target.value);
              setLength(newLength);
              generatePassword(newLength); // Live generation on sliding
            }}
            className="w-full h-2 bg-[#1B2130] rounded-lg appearance-none cursor-pointer accent-[#11AD32]"
          />
        </div>

        {/* Form Actions Footer */}
        <div className="flex justify-end">
          <button
            onClick={() => generatePassword(length)}
            className="bg-[#11AD32] hover:bg-[#0b6c20] hover:scale-105 text-[#090d16] font-bold p-3! rounded-lg transition-all duration-200 cursor-pointer text-sm"
          >
            Regenerate
          </button>
        </div>

      </div>
    </div>
  );
};

export default GenCode;