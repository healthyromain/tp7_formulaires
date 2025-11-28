import type { ReactNode } from 'react';

export type FieldErrorProps = {
  error?: ReactNode;
};

export function FieldError({ error }: FieldErrorProps) {
  if (!error) return null;
  
  return (
    <span style={{ color: 'red', fontSize: '14px', marginTop: '4px' }}>
      {error}
    </span>
  );
}
