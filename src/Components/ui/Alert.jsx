import React from "react";

export const Alert = ({ type = "info", children }) => {
  let bgColor = "bg-blue-100 text-blue-700";
  if (type === "error") bgColor = "bg-red-100 text-red-700";
  if (type === "success") bgColor = "bg-green-100 text-green-700";

  return (
    <div className={`p-3 rounded mb-4 ${bgColor}`}>{children}</div>
  );
};
