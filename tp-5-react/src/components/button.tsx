import { useState } from "react";

export function ToggleBoolButton() {
  const [bool, setBool] = useState<boolean>(false);

  function toggleBool() {
    //V1
    //setBool(!bool);

    setBool((actualBool) => !actualBool);
  }

  return (
    <button onClick={toggleBool}>
      Clique sur moi ({bool ? "true" : "false"})
    </button>
  );
}

export function Button() {
  const [visible, setVisible] = useState<boolean>(false);

  function toggleText() {
    setVisible((prev) => !prev);
  }

  return (
    <div>
      <button style={{background: "black", borderRadius: "15px", padding: "10px"}} onClick={toggleText}>
        {visible ? "Cacher le texte" : "Afficher le texte"}
      </button>

      {visible && <p> Que la force soit avec toi ! </p>}
    </div>
  );
}