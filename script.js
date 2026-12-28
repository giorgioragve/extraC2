// 1. შემოსავალი: ყოველ 30-ე დღეს — 870 ₾
function getIncome(day) {
    return day % 30 === 0 ? 870 : 0;
}

// 2. ხარჯი: ყოველ მე-7 დღეს — 60 ₾, სხვა დღეებში — 25 ₾
function getExpense(day) {
    return day % 7 === 0 ? 60 : 25;
}

let balance = 1000;
let minBalance = balance;

for (let day = 1; day <= 365; day++) {
    balance += getIncome(day) - getExpense(day);

    if (balance < minBalance) {
        minBalance = balance;
    }
}

console.log(`წლის ბოლოს: ${balance} ₾`);
console.log(`ყველაზე დაბალი ბალანსი: ${minBalance} ₾`);