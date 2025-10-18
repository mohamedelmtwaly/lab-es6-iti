//1- Define an array of numbers (only let is allowed)
// Sort them ascending then descending (using array sort method and Arrow
// functions)
// Filter numbers larger than 50 (using array filter method and Arrow functions)
// Display Max and Min Numbers (using math methods and spread operator)
// 2- Define javascript function that takes only 2 arguments operator and any
// numbers of integers (using Rest operator) then display the result of operation on
// console on one line (using substitution $ with bactecks ` ) as follow
// “result of sum operation for 3,1,6,3 is 13”

let numbers = [22,56,78,100, 22,6,8,9,78];

//sort 

//acending 

let arrayAcen =[...numbers.sort(function (a, b ) {
  return a - b 
})]
 
console.log(arrayAcen);

//decinding
let arrayDcen =[...numbers.sort(function (a, b ) {
  return b - a
})]

console.log(arrayDcen);

//filter 

let filteredArray = numbers.filter(function (ele) {
  return ele > 50
})

console.log(filteredArray);

//max value 
let maxNumber = Math.max(...numbers);
console.log(maxNumber);
//min value 
let minNumber = Math.min(...numbers);
console.log(minNumber);

//
function calculate(operator, ...numbers) {
  let result;

  switch (operator) {
    case "sum":
      result = numbers.reduce((acc, num) => acc + num, 0);
      break;

    case "multiply":
      result = numbers.reduce((acc, num) => acc * num, 1);
      break;

    case "subtract":
      result = numbers.reduce((acc, num) => acc - num);
      break;

    case "divide":
      result = numbers.reduce((acc, num) => acc / num);
      break;

    default:
      console.log(" Unknown operator");
      return;
  }

  console.log(`result of ${operator} operation for ${numbers.join(",")} is ${result}`);
}

const projectId = prompt("Enter Project ID:");
const projectName = prompt("Enter Project Name:");
const duration = prompt("Enter Project Duration (in months):");

const project = {
  projectId, // نفس الاسم = نفس القيمة
  projectName,
  duration,
  
  // method anonymous (بدون اسم خارجي)
  printData() {
    console.log(`📋 Project Details:
    ID: ${this.projectId}
    Name: ${this.projectName}
    Duration: ${this.duration} months
    `);
  }
};

// استدعاء الميثود
project.printData();
