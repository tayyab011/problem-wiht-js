//1

let reverse = "";
let sentence = "hello";

for (const letter of sentence) {
  reverse = letter + reverse;
}


 reverse = sentence.split("").reverse().join("");
console.log(reverse);


//2

let vowel = "programming";
let s=0;
for (let vo of vowel) {
  if (vo=="a" ||vo=="e" ||vo=="i" ||vo=="o" ||vo=="u" ||vo=="A" ||vo=="E" ||vo=="I" ||vo=="O" ||vo=="U" ) {
    s++;
  }
}
console.log(s)

//3
;
let palindrom = "madam";
let pr="";
for (let vo of palindrom) {
  pr += vo ;
}
const revpel=pr.split("").reverse().join("")
if (palindrom===revpel) {
    console.log(true);
}else{
     console.log(false);
}


//4
function Max(arr) {
  let max = -9999999999;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}


console.log(Max([5, 1, 9, 3]))


//5
function Duplicates(arr) {
  let unique = [];

  for (let i = 0; i < arr.length; i++) {
    if (!unique.includes(arr[i])) {
      unique.push(arr[i]);
    }
  }
  return unique;
}


Duplicates([1, 2, 2, 3, 4, 4]);

//6
function sumArray(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

// Example
sumArray([1, 2, 3, 4]);



//7
function findEvenNumbers(arr) {
  let evens = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evens.push(arr[i]);
    }
  }
  return evens;
}


findEvenNumbers([1, 2, 3, 4, 5, 6]);

//8
function capitalizeWords(str) {
  let result = "";
  let makeCapital = true;

  for (let i = 0; i < str.length; i++) {
    if (makeCapital && str[i] !== " ") {
      result += str[i].toUpperCase();
      makeCapital = false;
    } else {
      result += str[i];
    }

    if (str[i] === " ") {
      makeCapital = true;
    }
  }

  return result;
}

capitalizeWords("hello world");

//9

function factorial(num) {
  let result = 1;

  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
}

console.log(factorial(5))


//10

function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}


pingPong();

