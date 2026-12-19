import PropTypes from "prop-types";
import React, { useEffect, useRef } from "react";
import { cn } from "../../lib/utils";
import { fieldStyles } from "./input";

// Grows with its content.
const TextArea = React.forwardRef((props, ref) => {
  const { className, rows, onInput, ...restProps } = props;
  const textAreaRef = useRef(null);

  const resize = () => {
    const textArea = textAreaRef.current;
    if (!textArea) return;
    textArea.style.height = "auto";
    textArea.style.height = `${textArea.scrollHeight}px`;
  };

  useEffect(resize, [restProps.value]);

  return (
    <textarea
      rows={rows || 3}
      ref={(node) => {
        textAreaRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      onInput={(e) => {
        resize();
        onInput?.(e);
      }}
      className={cn(fieldStyles, "resize-none", className)}
      {...restProps}
    />
  );
});

TextArea.displayName = "TextArea";
TextArea.propTypes = { className: PropTypes.string, rows: PropTypes.number, onInput: PropTypes.func };

export { TextArea };
