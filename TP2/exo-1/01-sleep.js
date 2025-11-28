async function sleep(ms) {
  return new Promise((resolve, reject) => {
    if (typeof ms !== "number" || isNaN(ms)) {
      reject("Erreur :");
      return;
    }
    setTimeout(resolve, ms);
  });
}