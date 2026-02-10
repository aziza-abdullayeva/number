// Number Methods
let num = 1_000_000
let myNum = 4.1

// Rounding
console.log(Math.round(myNum));//normal yaxlitlash
console.log(Math.floor(myNum));//pasga qarab yaxlitlash
console.log(Math.ceil(myNum));//yuqoriga qarab yaxlitlash
console.log(Math.trunc(myNum));//nuqtadan keyingi qismi tashlab yuborish

//isNaN - son emasmani
// NaN - Not a Number - son emas
console.log(isNaN('abc'));//false
console.log(NaN === NaN);//fasle


//isFinite
console.log(isFinite('abc'));//false
console.log(isFinite(10));//true
console.log(isFinite(Infinity));//false 


//parseInt and parseFloat
//parseInt - butun songa o'girish
console.log(parseInt('100.9inc'));//100
//parseFloat - qoldiq, haqiqiy songa o'girish
console.log(parseFloat('100.9px'));//100.9

let num2 = 123.456489012345
console.log(num2.toFixed(3));//123.456 string 

// random - 0 dan  1 gacha tasodifiy sonlar qaytaradi
let fandomNumber = Math.floor(Math.random()* 100);
console.log(randomNumber)

// max and min
console.log(Math.max(1, 2, 3, 4, 5,));//eng katta sonni topadi
console.log(Math.min(1, 2, 3, 4, 5,));//eng kichik sonni topadi
console.log(Math.pow(2, 3));//darajaga ko'taradi
console.log(2 ** 3); //darajaga ko'taradi
console.log(Math.abs(-123));//musbat qiymat qaytaradi
