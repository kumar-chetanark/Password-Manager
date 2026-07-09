import React from "react";
import { useState } from "react";
import Add from "./Add";

const New = () => {
    const [modalOpen, setModalOpen] = useState(false);
    return (
      <div>
    <button onClick={() => setModalOpen(true)} className="bg-[#11AD32] text-[#090d16] flex text-sm gap-2 font-medium rounded-md px-4! py-1!">
      <span className="transform scale-250 font-bold mb-2!">+</span>
      <span className="mt-1!">New</span>
      </button>
            <Add isOpen={modalOpen} onClose={() => setModalOpen(false)}/>
            </div>
  );
};

export default New;
