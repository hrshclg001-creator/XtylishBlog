import React, { useId } from "react";

function Select({ options = [], label, className = "", ...props }, ref) {
  const id = useId();

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="inline-block mb-2 text-sm text-white font-medium"
        >
          {label}
        </label>
      )}
      <select
        {...props}
        id={id}
        ref={ref}
        className={`w-full px-4 py-2 rounded-lg bg-white/10 dark:bg-black/20 text-white border border-white/20 backdrop-blur-md outline-none focus:border-white/40 focus:bg-white/20 dark:focus:bg-black/30 transition-all duration-200 ${className}`}
      >
        {options?.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export default React.forwardRef(Select);
