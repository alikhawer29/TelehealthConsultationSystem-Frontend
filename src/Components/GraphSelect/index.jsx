import React from "react";

export const Select = (props) => {
  const handleChange = (event) => {
    const value = event.target.value;
    if (props?.onChange) {
      props.onChange(value);
    }
  };

  return (
    <>
      <label className={`cap ${props?.labelclass || ""}`}>
        {props?.label}
        {props?.span ? <span className="red-text">*</span> : ""}
      </label>

      <select
        name={props?.name}
        id={props?.id}
        value={props?.value || ""} // Use value from parent
        onChange={handleChange}
        className={`mainInput ${props.className || ""}`}
        style={props?.style}
      >
        {props?.children?.map((item) => (
          <option key={item?.value} value={item?.value}>
            {item?.text}
          </option>
        ))}
      </select>
    </>
  );
};
