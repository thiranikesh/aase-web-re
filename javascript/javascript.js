console.log("external script......")
document.write("ACPT")
document.write("<br>")
document.write("<br>")
document.write("AFSD")

document.write("<h1>ACPT</h1>")
document.write("<button>Click Me</button>")

// alert("Hello World")

//numbers
const num1 = 10.5;

//String
const str1 = "Hello World";

//boolean
const bool1 = true;
const obj = {
    name: "John",
    run: function() {  
    }
}

const arr = [1,32.5,"acpt",true, {name: "John"},obj];

//////////////////////////////////////////////////////
// let

let a = 10;
// can not redeclare a variable with let in the same scope
// let a = 20;

// can not blockscope a variable with let in the same scope
{let b = 20;}
console.log(a) // 10
// console.log(b) // 20

// can reasign a variable with let in the same scope
a = 20;
console.log(a) // 20

//////////////////////////////////////////////////////////

var c = 30;
// can redeclare a variable with var in the same scope
var c = 40;
console.log(c) // 40
// can reasign a variable with var in the same scope
c = 50;
console.log(c) // 50
// can blockscope a variable with var in the same scope
{var d = 60;}
console.log(d) // 60

///////////////////////////////////////////////////////////

const z =80;
// can not redeclare a variable with let in the same scope
// const z=74;

// can not reasign a variable with let in the same scope
// z=67;
console.log(z) // 80

// can not blockscope a variable with const in the same scope
{const z = 90;}
console.log(z) // 80

/////////////////////////////////////////////////////////////

// Arithmetic Operators
const num2 = 20;
const num3 = 30;
// Addition
const sum = num2 + num3;
console.log("Sum: " + sum); // 50
// Subtraction
const difference = num2 - num3;
console.log("Difference: " + difference); // -10
// Multiplication
const product = num2 * num3;
console.log("Product: " + product);
// Division
const quotient = num2 / num3;
console.log("Quotient: " + quotient);
// Modules
const remainder = num2 % num3;
console.log("Remainder: " + remainder); // 20
// Increment
let x = 5;
x++;
console.log("Increment: " + x); // 6

// Decrement
x--;
console.log("Decrement: " + x); // 5

// Comparison Operators

const num4 = 10;
const num5 = 20;
// Equal to
console.log("Equal = ",num4 == num5); // false
// Not equal to
console.log("Not Equal = ",num4 != num5); // true
// Greater than
console.log("Grater than = ",num5 > num4); // true
// Less than
console.log("Less than = ",num4 < num5); // true
// Greater than or equal to
console.log("Grater than or equl to = ",num5 >= num4); // true
// Less than or equal to
console.log("Les than or equal to = ",num4 <= num5); // true

// Logical operators
const num6 = 10;
const num7 = 20;

// AND operator
console.log("AND = ",num6 < num7 && num6 > 5); // true
// OR operator
console.log("OR = ",num6 < num7 || num6 < 5); // true
// NOT operator
console.log("NOT = ",!(num6 < num7)); // false

function myFunction() {
    console.log("Hello World");
}

function addNumbers(num7, num8) {
    return num7 + num8;
}
function subtractNumbers(num9, num10) {
    return num9 - num10;
}

myFunction();

const veriableFunction =() =>{
    console.log("Hello World veriable function");
}

veriableFunction();

function student(name1,name2,name3) {
    console.log("Student 1 Name: " + name1);
    console.log("Student 2 Name: " + name2);
    console.log("Student 3 Name: " + name3);
}

student("John","Doe","Smith");
student("Thiran","Doer","Smithkl");
student("Kavindu","Tharindu","malith");


numberEqual(12,13)

function numberEqual(num11,num12) {
   let sum  = num11 + num12;
    console.log("sum: " + sum);
}

function numberSum(num13,num14) {
    let sum = num13 + num14;
    return sum;
}
const result = numberSum(1277,13333);
console.log("Result: " + result);

//flow Controolers
//if

if(true) {
    console.log("This is true");
}else {
    console.log("This is false");
}
if(false) {
    console.log("This is true");
}else {
    console.log("This is false");
}

const stu1 = 10;
const stu2 = 20;

if(stu1 > stu2) {
    console.log("Student 1 is greater than Student 2");
}else if (stu1<stu2) {
    console.log("Student 2 is greater than Student 1 ")
} else {
    console.log("Student 2 is equal Student 1")

}

//switch case
const val ="AFSD"

switch ("AFSD") {
    case "Thiran":
        console.log("This is Thiran");
        break;
        case "AFSD":
        console.log("This is AFSD");
        break;
        case "ACPT":
        console.log("This is ACPT");
        break;
        case"kavindu":
        console.log("This is kavindu");
        break;

    default:
        console.log("This is default");
        break;
}

for(let i = 0; i < 10; i++) {
    console.log("For Loop: " + i);
}

const arr1 = [1,2,3,4,5];
for(let i = 0; i < arr1.length; i++) {
    console.log("For Loop Array: " + arr1[i]);
}

let whileCounter = 0;
while(whileCounter < 10) {
    console.log("While Loop: " + whileCounter);
    whileCounter++;
}

let child =0;
do {
    console.log("Do While Loop: " + child);
    child++;
}while(child < 10);

for(let i = 0; i < 10; i++) {
    if(i == 5) {
        break;
    }
    console.log("For Loop with Break: " + i);
}

for(let i = 0; i < 10; i++) {
    if(i == 5) {
        continue;
    }
    console.log("For Loop with Continue: " + i);
}

//object
const person = {
    name: "Thiran Nikesh",
    age: 24,
    address:"Negombo",
    Id: "200200800371",

    run:function() {
        console.log("Person is running");
    },
    eat:function() {
        console.log("Person is eating");
    },
    dance:function(){
        console.log("can dancing")
    },
}

const name =person.name;
console.log("Name: " + name);
const age = person.age;
console.log("Age: " + age);
const address = person.address;
console.log("Address: " + address);
const Id = person.Id;
console.log("ID: " + Id);

person.run();
person.eat();
person.dance(); 

//Array
const arr2 = [45,"Pasan",true, {name: "John"},person];
console.log("Array: " + arr2);
console.log("Array Length: " + arr2.length);
arr2[4].run();

const fruits = ["Apple", "Banana", "Orange", "Mango"];
console.log("Fruits Array: " + fruits);
const fruit = fruits.pop();
console.log("Popped Fruit: " + fruit);
console.log("Fruits Array: " + fruits);

fruits.push("Pineapple");
console.log("Fruits Array: " + fruits);

const firstFruit = fruits.shift();
console.log("Shifted Fruit: " + firstFruit);
console.log("Fruits Array: " + fruits);

fruits.unshift("Strawberry");
console.log("Fruits Array: " + fruits);

fruits.splice(1, 2);
console.log("Fruits Array: " + fruits);

fruits.splice(1, 0, "Grapes", "Watermelon");
console.log("Fruits Array: " + fruits);

fruits.sort();
console.log("Fruits Array: " + fruits);

fruits.reverse();
console.log("Fruits Array: " + fruits);

fruits.forEach(function(fruit) {
    console.log("Fruit: " + fruit);
});

const newFruits = fruits.map(function(fruit) {
    return fruit + " is a fruit";
});
console.log("New Fruits Array: " + newFruits);


function clickMe() {
    console.log("Click Event")
}

