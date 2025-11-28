import { useState } from 'react';
import { Eye, EyeClosed } from '@phosphor-icons/react';
import { TextField, type TextFieldProps } from './text-field';

export type PasswordInputProps = Omit<TextFieldProps, 'type' | 'rightElement'>;

export function PasswordInput(props: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <TextField
      {...props}
      type={showPassword ? 'text' : 'password'}
      rightElement={
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {showPassword ? <EyeClosed size={20} /> : <Eye size={20} />}
        </button>
      }
    />
  );
}
