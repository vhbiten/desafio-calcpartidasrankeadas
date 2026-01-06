const totalWins = 10;
const totalLosses = 7;

function determineWins(totalWins, totalLosses) {
  let wins = totalWins - totalLosses;
  return wins;
}

function determineRank(wins) {
  if (wins < 10) return "Ferro";
  if (wins <= 20) return "Bronze";
  if (wins <= 50) return "Prata";
  if (wins <= 80) return "Ouro";
  if (wins <= 90) return "Diamante";
  if (wins <= 100) return "Lendário";
  return "Imortal";
}

const wins = determineWins(totalWins, totalLosses);
const rank = determineRank(wins);

console.log(`O Herói tem saldo de ${wins} e está no nível de ${rank}`);
