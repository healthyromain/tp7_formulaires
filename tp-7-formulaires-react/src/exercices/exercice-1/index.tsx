import { ControlledInput } from './controlled-input';
import { UncontrolledInput } from './uncontrolled-input';

export function Exercice1() {
  return (
    <div style={{ padding: '20px' }}>
      <h2>Exercice 1</h2>
      
      <div style={{ marginBottom: '30px' }}>
        <ControlledInput />
      </div>

      <div>
        <UncontrolledInput />
      </div>
    </div>
  );
}