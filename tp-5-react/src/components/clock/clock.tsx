import { useEffect, useState } from "react";

export function Clock() {
  const [time, setTime] = useState<Date>(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      const now = new Date();
      setTime(now);
      console.log("Mise à jour :", now.toISOString());
    }, 1000);

    return () => {
      clearInterval(intervalId);
      console.log("Intervalle arrêté !");
    };
  }, []); 

  return <h2>{time.toLocaleTimeString()}</h2>;
}