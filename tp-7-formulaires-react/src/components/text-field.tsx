import { useId } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { FieldLabel, type FieldLabelProps } from './field-label';
import { FieldError } from './field-error';

export type TextFieldProps = Omit<FieldLabelProps, 'htmlFor'> & InputHTMLAttributes<HTMLInputElement> & {
  rightElement?: ReactNode;
  error?: ReactNode;
};

export function TextField({ label, required, rightElement, error, ...inputProps }: TextFieldProps) {
  const id = useId();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <FieldLabel label={label} required={required} htmlFor={id} />
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        <input id={id} required={required} style={{ flex: 1, paddingRight: rightElement ? '40px' : undefined }} {...inputProps} />
        {rightElement && (
          <div style={{ position: 'absolute', right: '8px' }}>
            {rightElement}
          </div>
        )}
      </div>
      <FieldError error={error} />
    </div>
  );
}
