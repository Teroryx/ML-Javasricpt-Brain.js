const brain = require('brain.js');

const net = new brain.NeuralNetwork({
  hiddenLayers: [5, 5] // On crée deux couches de 5 neurones chacune
});

// 1. On entraîne l'IA avec des scénarios
console.log("Apprentissage des ambiances...");

net.train([
  // Mode Travail : Pas trop de bruit, peu de gens, bonne lumière
  { input: { lumiere: 0.8, bruit: 0.1, gens: 0.1 }, output: { travail: 1 } },
  { input: { lumiere: 0.5, bruit: 0.2, gens: 0.2 }, output: { travail: 1 } },
  
  // Mode Fête : Beaucoup de bruit, beaucoup de gens, lumière changeante
  { input: { lumiere: 0.3, bruit: 0.9, gens: 1.0 }, output: { fete: 1 } },
  { input: { lumiere: 0.2, bruit: 0.8, gens: 0.8 }, output: { fete: 1 } },
  
  // Mode Dodo/Relax : Pas de lumière, pas de bruit, seul
  { input: { lumiere: 0.0, bruit: 0.0, gens: 0.0 }, output: { relax: 1 } },
  { input: { lumiere: 0.3, bruit: 0.0, gens: 0.1 }, output: { relax: 1 } },

  { input: { lumiere: 0.5, bruit: 0.2, gens: 0.1 }, output: { coding: 1 } },
  { input: { lumiere: 0.3, bruit: 0.0, gens: 0.1 }, output: { coding: 1 } }
]);

// 2. On lui soumet un cas inconnu :
// Il y a un peu de bruit (0.5), pas mal de gens (0.7) et une lumière moyenne (0.4)
const testAmbiance = { lumiere: 0.0, bruit: 1.9, gens: 0.0 };
const result = net.run(testAmbiance);

console.log("Analyse de l'ambiance :", testAmbiance);
console.log(result);

// 3. Affichage stylé
const topResult = Object.keys(result).reduce((a, b) => result[a] > result[b] ? a : b);
console.log(`\nL'IA pense que c'est une ambiance : ${topResult.toUpperCase()} !`);