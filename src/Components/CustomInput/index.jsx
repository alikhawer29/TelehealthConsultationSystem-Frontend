import { useState } from "react";
import "./style.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEyeSlash, faEye } from "@fortawesome/free-solid-svg-icons";

const CustomInput = (props) => {
  const [typePass, setTypePass] = useState(true);
  const {
    label,
    labelclass,
    id,
    required,
    type,
    className,
    placeholder,
    value,
    name,
    rows,
    cols,
    onChange,
    onBlur,
    error,
    min, // ✅ Needed for date input
  } = props;

  const togglePassType = () => {
    setTypePass(!typePass);
  };

  return (
    <div className="inputWrapper">
      {label && (
        <label htmlFor={id} className={labelclass}>
          {label} {required && <span className="text-danger">*</span>}
        </label>
      )}

      {type === "password" ? (
        <div className="passwordWrapper">
          <input
            type={typePass ? "password" : "text"}
            id={id}
            name={name}
            className={className}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            placeholder={placeholder}
          />
          <button type="button" className="eyeButton" onClick={togglePassType}>
            <FontAwesomeIcon icon={typePass ? faEyeSlash : faEye} />
          </button>
        </div>
      ) : type === "textarea" ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          cols={cols}
          className={className}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          onBlur={onBlur}
          required={required}
        />
      ) : (
        <input
          type={type}
          id={id}
          name={name}
          className={className}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          min={min} // ✅ will be passed only when needed
        />
      )}

      {error && <div className="error-message red-text">{error}</div>}
    </div>
  );
};

export default CustomInput;
