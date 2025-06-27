import React from "react";

interface ToasterProps {
  message: string;
  type: "success" | "error";
  onClose: () => void;
}

const Toaster: React.FC<ToasterProps> = ({ message, type, onClose }) => (
  <div className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded shadow-lg text-white ${type === "success" ? "bg-green-600" : "bg-red-600"}`}>
    <div className="flex items-center gap-2">
      <span>{message}</span>
      <button className="ml-4 text-lg font-bold" onClick={onClose}>&times;</button>
    </div>
  </div>
);

export default Toaster;