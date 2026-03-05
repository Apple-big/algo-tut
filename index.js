/* var firstName = "John";
var lastName = "Doe";
 firstName = "Jane";

console.log("Full Name: " + firstName + " " + lastName);    
console.log(`Full Name: ${firstName} ${lastName}`);
console.log("Full Name: %s %s", firstName, lastName);    */
/* let studentOne = {
    name: "Alice",
    age: 20,
    major: "Computer Science"
};

let studentTwo = {
    name: "Bob",
    age: 22,
    major: "Mathematics"
};
let studentThree = {
    name: "Charlie",
    age: 21,
    major: "Physics"
};

console.log(studentOne);
console.log(studentTwo); */

/* let studentOne= {
    firstName: "Alice",
    lastName: "Johnson",
    age: 20,
    
};

 studentOne.age = 21;
 delete studentOne.lastName;
 studentOne.major = "Computer Science";

    console.log(studentOne); */

   /*  let Student=[
        {FirstName:"Alice",LastName:"Johnson",Age:20,Major:"Computer Science"},
        {FirstName:"Bob",LastName:"Smith",Age:22,Major:"Mathematics"},
        {FirstName:"Charlie",LastName:"Brown",Age:21,Major:"Physics"}
    ]
    console.table(Student); */



/* let num=[10,20,30,40,50];

num.push(60);
num.unshift(70);
num.pop();
num.shift();
num.splice(2,1);
console.log(num); */

/* const num = [10, 20, 30, 70,40, 50 ];
  for (let i = 0; i < num.length; i++) {
    console.log(num[i]);    
  } */
 
/* 
    let student = "emma";
    let action = " is studying";

    let result =(student + " " + action)

    console.log(result) */


/*     let num1 = 10;
    let num2 = 20;
    let num3 = +"50";
    
    let newNum = string(100);

    console.log(typeof newNum); */
    
/*     let string = "Elvis";
let reversed = string.split("").reverse().join("");
console.log(reversed); */

/* **** Zoo time **** */
/*
1 refer to winter
2 refer to spring
3 refer to summer
4 refer to autumn
*/
/* SWITCH (season) DO
    case 1 : Write("10h00 to 16h00"); BREAK;
    case 2 : Write("10h00 to 18h00"); BREAK;
    case 3 : Write("10h00 to 20h00"); BREAK;
   case 4 : Write("10h00 to 16h00"); BREAK;
   default : Write("Wrong number") // optional use of BREAK;
END_SWITCH */

/* SWITCH (n) DO
    CASE 1 : s: = s+1; 

    CASE 2 : s: = s+1; BREAK; 
    DEFAULT : s: = 10;
END_SWITCH */


/* Reversing a string */

/* let string = "Elvis";
let reversed = string.split("").reverse().join("");
console.log(reversed); */

/* function reverseString(str) {
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}

let string = "Coco Melon";
console.log(reverseString(string)); */

/* function reverse(str) {
    let reversed = '';
    for (let  char of str) {
        reversed = char + reversed;
    }
    return reversed;
} */

/* function reverse(str) {
    return str.split('').reverse().join('');
}
console.log(reverse("Coco Melon")); */

/* function reverseInteger(num) {
    let reversed = 0;
    while (num > 0) {
        let digit = num % 10;
        reversed = reversed * 10 + digit;
        num = Math.floor(num / 10);
    }
    return reversed;
}

console.log(reverseInteger(12345)); */

/* function reverseInt(n) {
    const reversed = n.toString().split('').reverse().join('');
    return reversed
}
console.log(reverseInt(12345)); */

/* function palindrome(str) {
    let reversed = str.split('').reverse().join('');
    return str === reversed;

}
console.log(palindrome("elvis")); */


/* function maxChar(str) {
    const charCount = {};
    let maxChar = '';
    let maxCount = 0;

    for (let char of str) {
        charCount[char] = (charCount[char] || 0) + 1;
        if (charCount[char] > maxCount) {
            maxChar = char;
            maxCount = charCount[char];
        }
    }
    return maxChar;
}

console.log(maxChar("hello world")); */



/* function maxChar(str) { 
    const charMap ={}
    for (let char of str) {
        if (charMap[char]) {
            charMap[char] = charMap[char] + 1;
        } else {
            charMap[char] = 1;
        }

    }
    
    return charMap; 
}
console.log(maxChar("helloworld")); */
