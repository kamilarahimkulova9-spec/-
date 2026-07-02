let bonusBalance = 500;
let purchaseCount = 2;
let standardPercent = 10;
let increasedPercent = 20;
let frequent = 5;
let finalPercent;
if (bonusBalance >= 5000) {
  finalPercent = increasedPercent;
} else {
  finalPercent = standardPercent;
}
if (purchaseCount >= 2) {
  finalPercent += frequent;
}
console.log(`Процент от покупки: ${finalPercent}%`);