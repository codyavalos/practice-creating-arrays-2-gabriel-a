let greetingArr = Array(7);
let filledArr = greetingArr.fill("Hello");
console.log(filledArr);

filledArr.fill("Hi", 2, 5);
console.log(filledArr);

let multArr = Array(5);
for (let i = 0; i < multArr.length; i++){
    multArr[i] = i * 10;
} console.log(multArr);