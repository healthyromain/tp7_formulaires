import { useState } from 'react';

export function ControlledInput() {
  const [value, setValue] = useState<string>('');

  return (
    <div>
      <h3>Mode contrôlé</h3>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Saisissez du texte"
      />
      <p>Valeur actuelle : {value}</p>
    </div>
  );
}