const obj = {
  initialProp: "My initial property",
  emptyProp: null,
};
console.log("Objet initial : ", obj);

obj.writtenProp = "written";
console.log("Ajout d'une propriété : ", obj);

obj.nestedProp = {
  key : "value",
};
console.log("Ajout d'une propriété imbriquée : ", obj);

console.log("Lecture d'une propriété imbriquée : ",obj.nestedProp.key);

console.log("Lecture d'un objet via for..in");
for (const prop in obj) {
  console.log(`${prop}: ${obj[prop]}`);
}

const filteredObj = Object.fromEntries(
  Object.entries(obj).filter(([key, value]) => value !== null)
);
console.log("Objet sans props nulles : ", filteredObj);