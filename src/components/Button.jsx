import React from "react";

function Button({
  children,
  type = "button",
  bgColor = "bg-white/20 dark:bg-black/20 hover:bg-white/30 dark:hover:bg-black/30",
  textColor = "text-white",
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      className={`px-6 py-2 rounded-full border border-white/20 backdrop-blur-md transition-all duration-300 ${bgColor} ${textColor} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
