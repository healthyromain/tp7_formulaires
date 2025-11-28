import { useId } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';

export type CheckboxFieldProps = {
  label: ReactNode;
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>;

export function CheckboxField({ label, ...inputProps }: CheckboxFieldProps) {
  const id = useId();

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <input id={id} type="checkbox" {...inputProps} />
      <label htmlFor={id} style={{ cursor: 'pointer' }}>
        {label}
      </label>
    </div>
  );
}
