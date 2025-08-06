import React from "react";

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-[#1E1D2B] p-6 rounded-[16px] border border-[#373737] w-full max-w-lg">
        <button
          onClick={onClose}
          className="text-[#F6F6F6] float-right text-sm mb-2"
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;
