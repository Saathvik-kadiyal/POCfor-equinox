import React from 'react';
import './inputField.css';

const InputField = ({ value, onChange, type, error, placeholder,label }) => {
  return (
    <div className='inputDiv'>
      <label >{label}</label>
      <input
        value={value}
        onChange={onChange}
        type={type}
        placeholder={placeholder}
        className={`input ${error ? 'error' : ''}`}
      />
      {error && <p className="errorMessage">{error}</p>}
    </div>
  );
};

export default InputField;
