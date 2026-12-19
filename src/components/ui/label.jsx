import PropTypes from "prop-types";
import React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cn } from "../../lib/utils";

const Label = React.forwardRef(({ className, ...restProps }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={cn(
      "text-sm font-medium text-zinc-800 dark:text-zinc-200 peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
      className
    )}
    {...restProps}
  />
));
Label.displayName = LabelPrimitive.Root.displayName;
Label.propTypes = { className: PropTypes.string };

export { Label };
