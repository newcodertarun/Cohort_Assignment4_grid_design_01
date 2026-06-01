/*function evenOrOdd(a){
    if(a % 2 == 0){
        console.log("This is a even Number.");        
    }else{
        console.log("This is a odd Number.");
    }
    return a
}
evenOrOdd(17)*/
 
/*function fahrenheit(cl) {
    let fi = (cl * 9/5) + 32;
    
    console.log(fi);
    return fi
}
fahrenheit(36)*/

/*function checkNum(a,b){
    if (a > b) {
        console.log(`${a} is greater than ${b}.`);
    }
    else if(a < b){
        console.log(`${a} is less than ${b}.`);
    }else{
        console.log("what numbers you give those are equal.");
        
    }
}
checkNum(12,12)*/

/*function areaRectangular(length, width) {
    area = length * width;
    console.log("Area of rectangle = ", area);
    
}
areaRectangular(8,5)*/

/* function ageCheck(age) {
    if (age >= 18) {
        console.log("You are adult now.");
    }else{
        console.log("You are minor.");
    }
}

ageCheck(15)*/

/*function reverseString(str){
    let reversedstr = "";
    for (let i = str.length - 1;i >= 0;i--){
        reversedstr += str[i];
    }
    return reversedstr;
}

console.log(reverseString("javascript"));*/

/*let multipyNum = function(num1,num2){
    let multipy = num1 * num2;
    return multipy;
}
console.log(multipyNum(10,5));*/

/*const greet = (name) => {
    console.log("welcome " + name);
    
}

greet("tarun")*/

/*const sumAll = (...numbers) => {
    let total = 0;
    for(let i = 0; i < numbers.length; i++){
        total += numbers[i];
    }
    return total;
}

console.log(sumAll(5,10,15,5,8,7,9,6,3,4,7,5,1));*/


/*const countVowels = (str) => {
    let count = 0;
    const vowels = ['a','e','i','o','u'];
    for(let i = str.length - 1; i >= 0; i--){
        if(vowels.includes(str[i])){
            count++;
        }
    }
    return count;
}

console.log(countVowels("sankar"));*/

     
/*const isPalindrome = (str) => {
    let cleanstr = str.toLowerCase();
    let reversedstr = cleanstr.split("").reverse().join("");
    return reversedstr===cleanstr;

}
console.log(isPalindrome("amma"));*/

/*setTimeout (function(){
    console.log("3 seconds passed");
    
},3000);*/

/*const sayHi = function(){console.log("Hi!");}

function callTwice(fn){
    fn();
    fn();
}

callTwice(sayHi);


function greetSomeone(greeting){
    return function(name){
        console.log(greeting+", "+ name);
    }

}
const greetHello = greetSomeone("welcome");
greetHello("Tarun")*/

/*const factorial = (num) => {
    if(num === 0 || num === 1){
        return 1;
    }
    return num * factorial(num - 1);
}

console.log(factorial(5));*/
