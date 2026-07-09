import React from "react";
import GenCode from "./GenCode";
import { useState } from "react";

const Generator = () => {
    const [modalOpen, setModalOpen] = useState(false);
    return (
      <div>
      <button
    onClick={() => setModalOpen(true)}      className="bg-[#1B2130] text-white text-sm font-bold rounded-md px-4! py-1!">
      # Generator
      </button>
      <GenCode 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
            />
            </div>
  );
};

export default Generator;
