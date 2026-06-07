import React, { useId } from "react";

const Input = React.forwardRef(function Input(
  { label, type = "text", className = "", ...props },
  ref,
) {
  const id = useId();
  return (
    <div className="w-full">
      {label && (
        <label
          className="inline-block mb-2 text-sm text-white font-medium"
          htmlFor={id}
        >
          {label}
        </label>
      )}
      <input
        type={type}
        className={`w-full px-4 py-2 rounded-lg bg-white/10 dark:bg-black/20 text-white placeholder-white/70 border border-white/20 backdrop-blur-md outline-none focus:border-white/40 focus:bg-white/20 dark:focus:bg-black/30 transition-all duration-200 ${className}`}
        ref={ref}
        {...props}
        id={id}
      />
    </div>
  );
});

export default Input;
