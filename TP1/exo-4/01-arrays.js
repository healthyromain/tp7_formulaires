console.log('Tableaux :');
const arr = ["initiale"];
console.log('Valeur initiale : ', arr);

arr[1] = 1;
console.log("Ajout via écriture d'index : ", arr);

arr.push(2);
console.log('Ajout à la fin : ', arr);

arr.unshift(-1);
console.log("Ajout au début : ", arr); 

// Ajoute +1 à chaque valeur du tableau
const modifiedArr = arr.map((value) => {
  return value + 1;
});
console.log("Modification de chaque valeur du tableau :", modifiedArr);

// Ne garde que les valeurs numériques dans le tableau
const filteredArr = arr.filter((value) => typeof value === "number");
console.log("Ne garde que les valeurs numériques : ", filteredArr);