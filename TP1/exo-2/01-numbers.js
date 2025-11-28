const value1 = 1.42;
const value2 = "de toute évidence, je ne suis pas un nombre";

console.log("parseInt(1.42) :", parseInt(value1));
console.log("parseFloat(1.42) :", parseFloat(value1));

console.log("parseInt(non numérique) :", parseInt(value2));
console.log("parseFloat(non numérique) :", parseFloat(value2));


/*
1. 
a) La principale différence entre parseInt et parseFloat est que parseInt ne retourne qu'un entier alors que parseFloat retourne un nombre à virgule flottante.
b) Si ce n'est pas un les 2 fonctions retournes NaN (Not a Number) -> ce n'est pas un nombre.
c) Nous pouvons utiliser la fonction isNaN() pour vérifier si une valeur est NaN.
Par exemple : isNaN(parseInt(value2)) => true

2.

*/