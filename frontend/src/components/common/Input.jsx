import React from 'react';
import { cn } from '../../utils/cn';

const Input = React.forwardRef(({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  error,
  hint,
  leftIcon,
  rightIcon,
  className,
  inputClassName,
  required,
  disabled,
  ...props
}, ref) => {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      {label && (
        <label htmlFor={name} className="label">
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      <div className="relative flex items-center">
        {leftIcon && (
          <span className="absolute left-3 text-surface-400 flex items-center pointer-events-none">
            {leftIcon}
          </span>
        )}
        <input
          ref={ref}
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          className={cn(
            'input-field',
            leftIcon && 'pl-9',
            rightIcon && 'pr-9',
            error && 'input-error',
            inputClassName
          )}
          {...props}
        />
        {rightIcon && (
          <span className="absolute right-3 text-surface-400 flex items-center pointer-events-none">
            {rightIcon}
          </span>
        )}
      </div>
      {error && <p className="text-xs text-red-500 mt-0.5">{error}</p>}
      {hint && !error && <p className="text-xs text-surface-400">{hint}</p>}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
