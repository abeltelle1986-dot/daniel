import { useState, useEffect, useRef } from 'react';

interface MoneyInputProps {
  label: string;
  value: number;
  onChange: (n: number) => void;
  placeholder?: string;
  prefix?: string;
  suffix?: string;
  required?: boolean;
  id: string;
  hint?: string;
}

export default function MoneyInput({
  label,
  value,
  onChange,
  placeholder = '0',
  prefix = '$',
  suffix,
  required = false,
  id,
  hint,
}: MoneyInputProps) {
  const [display, setDisplay] = useState(() => (value ? value.toLocaleString('en-US') : ''));
  const focused = useRef(false);

  useEffect(() => {
    if (!focused.current) {
      setDisplay(value ? value.toLocaleString('en-US') : '');
    }
  }, [value]);

  return (
    <div className="money-field">
      <label htmlFor={id}>
        {label}
        {required && <span className="req"> *</span>}
      </label>
      <div className="money-input-wrap">
        {prefix && <span className="affix">{prefix}</span>}
        <input
          id={id}
          type="text"
          inputMode="decimal"
          className="input money-input"
          value={display}
          placeholder={placeholder}
          onFocus={() => (focused.current = true)}
          onBlur={() => {
            focused.current = false;
            setDisplay(value ? value.toLocaleString('en-US') : '');
          }}
          onChange={(e) => {
            const raw = e.target.value.replace(/[^0-9.]/g, '');
            setDisplay(raw);
            onChange(raw ? parseFloat(raw) : 0);
          }}
        />
        {suffix && <span className="affix suffix">{suffix}</span>}
      </div>
      {hint && <span className="field-hint">{hint}</span>}
    </div>
  );
}
