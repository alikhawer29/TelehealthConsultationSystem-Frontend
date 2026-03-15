import React from "react";
import "./style.css";

const CustomButton = (props) => {
  const pendingText = "Loading...";

  // Ensure onClick is always a function or provide a default function
  const handleClick =
    typeof props?.onClick === "function" ? props.onClick : () => {};

  return (
    <button
      style={props?.style}
      className={`site-btn ${props?.variant} ${props?.className}`}
      type={props?.type || "button"}
      onClick={handleClick}
      disabled={props?.isPending}
    >
      {props?.isPending ? pendingText : props?.text}
    </button>
  );
};

export default CustomButton;
