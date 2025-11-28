import { useState } from 'react';
import { TextField } from '../../components/text-field';
import { PasswordInput } from '../../components/password-input';
import { CheckboxField } from '../../components/checkbox-field';
import { CheckboxListField } from '../../components/checkbox-list-field';

export function Exercice2() {
  const [realTimeValue, setRealTimeValue] = useState('');
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <h2>EXERCICE 2</h2>
      <TextField 
        label="LABEL" 
        placeholder="Placeholder..." 
      />
      
      <h2>CHAMP TEXTUEL</h2>    
      <TextField 
        label="DÉFAUT" 
        placeholder="Défaut..."
      />
      
      <TextField 
        label="REQUIS" 
        required 
        placeholder="Requis..."
      />
      
      <TextField 
        label="VALEUR PAR DÉFAUT" 
        defaultValue="Ma valeur"
      />
      
      <div>
        <TextField 
          label="AFFICHAGE TEMPS RÉEL DE LA VALEUR" 
          placeholder="Cette valeur est affichée en temps réel"
          value={realTimeValue}
          onChange={(e) => setRealTimeValue(e.target.value)}
        />
        <p>{realTimeValue}</p>
      </div>

      <h2>CHAMP MOT DE PASSE</h2>
      
      <PasswordInput 
        label="MOT DE PASSE" 
      />
      
      <PasswordInput 
        label="MOT DE PASSE" 
        defaultValue="mon super mot de passe"
      />

      <h2>CASE À COCHER</h2>
      
      <CheckboxField 
        label="Oui"
        checked={isChecked}
        onChange={(e) => setIsChecked(e.target.checked)}
      />

      <h2>CASE À COCHER (CHOIX MULTIPLES)</h2>
      
      <CheckboxListField 
        label="CHOIX MULTIPLES"
        options={[
          { label: "Onion", value: "onion", checked: true },
          { label: "Pickles", value: "pickles" },
          { label: "Salad", value: "salad" }
        ]}
        onChange={(checkedValues: string[]) => console.log(checkedValues)}
      />
    </div>
  );
}
