//import { useState } from 'react'
/*import './App.css'

function App() {
  // déclaration de la variable
  const myString = "J'aime les maths"
  const monBoolean : boolean = true
  const monTab: Array<number> = [ 1, 5, -2, 8, 9 ]; 

  const mesInvites = [
    { age: 50, nom: "Gérard" },
    { age: 60, nom: "Estelle" },
    { age: 17, nom: "Laurie" }
  ]

  return (
    <div>
      {}
      <p>{myString}</p>

      {}
      <p>
        Aujourd'hui le nombre aléatoire est :{" "}
        {Math.random() % 2 === 0 ? "pair" : "impair"}
      </p>

      {}
      <p>
        {monBoolean ? "le booléen est vrai" : "le booléen est faux"}
      </p>

      {}
      <p>
        {monBoolean && "Affiché que si true"}
      </p>

      {}
      <div>
        {monTab.map((valeur, index) => (
          <p key={index}>
            il fait {valeur}° degré{Math.abs(valeur) > 1 ? "s" : ""} dehors
          </p>
        ))}
      </div>

      {}
      <div>
        {mesInvites.map((invite, index) => (
          <p key={index}>
            J'ai eu un invité qui s'appelle {invite.nom} et qui a {invite.age}
          </p>
        ))}
      </div>

      <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
        {meteoData.map((data, idx) => (
          <MeteoCard key={idx} data={data} />
        ))}
      </div>
    </div>
  )
}
export default App*/
import './App.css'
import Paragraph from './components/paragraph'
import Check from './components/check'
import MeteoCard from './components/meteo/MeteoCard'
import { MeteoData, MeteoCondition } from './components/meteo/types'

function App() {
  const myString = "J'aime les maths"
  const monBooleen: boolean = true

  const meteoData: MeteoData[] = [
    { temperature: 18, condition: MeteoCondition.Sun, date: new Date(2024, 5, 10) },
    { temperature: 15, condition: MeteoCondition.Cloud, date: new Date(2024, 5, 11) },
    { temperature: 12, condition: MeteoCondition.Rain, date: new Date(2024, 5, 12) },
  ]

  return (
    <div>
      {}
      <Paragraph>{myString}</Paragraph>

      <Paragraph>
        Aujourd'hui le nombre aléatoire est :{" "}
        {Math.random() % 2 === 0 ? "pair" : "impair"}
      </Paragraph>

      {}
      <Check checked={monBooleen} />

      <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
        {meteoData.map((data, idx) => (
          <MeteoCard key={idx} data={data} />
        ))}
      </div>
    </div>
  )
}

export default App