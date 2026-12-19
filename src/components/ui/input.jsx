import PropTypes from "prop-types";
import React from "react";
import { cn } from "../../lib/utils";

export const fieldStyles =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 " +
  "focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 " +
  "disabled:cursor-not-allowed disabled:bg-zinc-100 disabled:text-zinc-500 " +
  "dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-300 dark:focus:ring-white/10 dark:disabled:bg-zinc-800";

const Input = React.forwardRef(({ className, type, ...restProps }, ref) => {
  if (type === "textarea") {
    return (
      <textarea
        ref={ref}
        className={cn(fieldStyles, "min-h-32 resize-y", className)}
        {...restProps}
      />
    );
  }
  return <input type={type} ref={ref} className={cn(fieldStyles, "h-10", className)} {...restProps} />;
});

Input.displayName = "Input";
Input.propTypes = { className: PropTypes.string, type: PropTypes.string };

export { Input };

export const LabelInputContainer = ({ children, className }) => {
  return <div className={cn("flex w-full flex-col gap-1.5", className)}>{children}</div>;
};

LabelInputContainer.propTypes = { children: PropTypes.node, className: PropTypes.string };
