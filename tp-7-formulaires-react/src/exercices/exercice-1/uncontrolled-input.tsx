import { useRef } from 'react';

export function UncontrolledInput() {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    if (inputRef.current) {
      alert(`Valeur de l'input : ${inputRef.current.value}`);
      console.log('Valeur de l\'input :', inputRef.current.value);
    }
  };

  return (
    <div>
      <h3>Mode non-contrôlé</h3>
      <input
        type="text"
        ref={inputRef}
        placeholder="Saisissez du texte"
      />
      <button onClick={handleClick}>
        Afficher la valeur
      </button>
    </div>
  );
}
