async function sleep(ms) {
  return new Promise((resolve, reject) => {
    if (typeof ms !== "number" || isNaN(ms)) {
      reject("Erreur :");
      return;
    }
    setTimeout(resolve, ms);
  });
}

async function main() {
  await sleep(1_000);
  await sleep(2_000);
  await sleep(2_000);
}

console.log("Début");
console.time("execution");
main()
  .then(() => {
    console.timeEnd("execution");
    process.exit(0);
  });