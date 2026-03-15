import React, { useState } from 'react';
import { Field, ErrorMessage, useField } from 'formik';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';

const FormikField = ({
  name,
  label,
  as = 'input',
  placeholder,
  rows,
  className,
  labelClass,
  span,
  noMargin,
  type = 'text',
}) => {
  const [field] = useField(name);
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordField = type === 'password';

  return (
    <div className={`col-xl-12 col-md-12 ${noMargin ? '' : 'mb-3'}`}>
      {label && (
        <label className={labelClass}>
          {label}
          {span ? <span className="red-text">*</span> : ''}
        </label>
      )}

      <div className="position-relative">
        <Field
          {...field}
          as={as}
          name={name}
          type={isPasswordField ? (showPassword ? 'text' : 'password') : type}
          placeholder={placeholder}
          rows={rows}
          className={`${className} ${isPasswordField ? 'pr-5' : ''}`}
        />
        {isPasswordField && (
          <span
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: 'absolute',
              top: '50%',
              right: '15px',
              transform: 'translateY(-50%)',
              cursor: 'pointer',
              color: '#6c757d',
            }}
          >
            <FontAwesomeIcon icon={showPassword ? faEye : faEyeSlash} />
          </span>
        )}
      </div>

      <ErrorMessage name={name} component="div" className="errorText red-text" />
    </div>
  );
};

export default React.memo(FormikField);
