import { useState } from 'react';
import type { ReactNode } from 'react';
import { CheckboxField } from './checkbox-field';

export type ListOption = {
  label: ReactNode;
  value: string;
  checked?: boolean;
};

export type CheckboxListFieldProps = {
  label: ReactNode;
  options: ListOption[];
  onChange?: (checkedValues: string[]) => void;
};

export function CheckboxListField({ label, options: initialOptions, onChange }: CheckboxListFieldProps) {
  const [options, setOptions] = useState(initialOptions);

  const handleCheckboxChange = (value: string, checked: boolean) => {
    const updatedOptions = options.map(option =>
      option.value === value ? { ...option, checked } : option
    );
    setOptions(updatedOptions);

    if (onChange) {
      const checkedValues = updatedOptions
        .filter(option => option.checked)
        .map(option => option.value);
      onChange(checkedValues);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ fontWeight: 'bold', marginBottom: '4px', color: '#8B4513' }}>{label}</div>
      {options.map(option => (
        <CheckboxField
          key={option.value}
          label={option.label}
          checked={option.checked || false}
          onChange={(e) => handleCheckboxChange(option.value, e.target.checked)}
        />
      ))}
    </div>
  );
}
