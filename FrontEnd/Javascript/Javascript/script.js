// Example 1: var is function-scoped (or global if outside a function)
function testVar() {
  if (true) {
    var x = 10;
  }
  console.log("var x =", x); // Accessible outside block
}
testVar();

// Example 2: let is block-scoped
function testLet() {
  if (true) {
    let y = 20;
    console.log("inside block let y =", y); // works
  }
  // console.log(y); // Error
}
testLet();

// Example 3: const is also block-scoped, but cannot be reassigned
function testConst() {
  const z = 30;
  console.log("const z =", z);
  // z = 40; // Error: Assignment to constant variable
}
testConst();


// =================== Hoisting ==================

console.log(a);
var a = 5;


console.log(b); //  ReferenceError
let b = 10;



// ================ Functions ====================

// 1. Function Declaration (hoisted)
sayHello(); //  Works before definition
function sayHello() {
  console.log("Hello from function declaration");
}

// 2. Function Expression (not hoisted)

sayHi(); //Error
const sayHi = function () {
  console.log("Hello from function expression");
};
sayHi(); //  Works after definition

// 3. Arrow Function 
const sayHey = () => {
  console.log("Hello from arrow function");
};
sayHey();


// =============== Callback fucntions and Higher order functions ================
function test(n) {
    return n+2
}

function newTest(test) {
    let arr = [1,2,3,4]
    let n = []
    for(let i =0; i<arr.length; i++) {
        n.push(test(arr[i]))
    }
    return n
}
console.log(newTest(test))

// =============== Array methods - map and foreach ================

const numbers = [1, 2, 3, 4];
const doubled = numbers.map(function(num) {
  return num * 2;
});
console.log(doubled); // [2, 4, 6, 8]


const fruits = ["apple", "mango", "banana"];
fruits.forEach(function(fruit, index) {
  console.log(index, fruit);
});
// Output:
// 0 apple
// 1 mango
// 2 banana


// =============== Array destructuring ================

const colors = ["red", "green", "blue"];
const [first, second] = colors;
console.log(first);  // red
console.log(second); // green

// =============== Object destructuring ================

const person = { name: "Ali", age: 22, city: "Lahore" };
const { name, city } = person;
console.log(name); // Ali
console.log(city); // Lahore

// =============== Spread operator ================

const nums1 = [1, 2, 3];
const nums2 = [...nums1, 4, 5];
console.log(nums2); // [1, 2, 3, 4, 5]

const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1, c: 3 };
console.log(obj2); // { a: 1, b: 2, c: 3 }

// =============== template literals ================

const user = "Sara";
const age = 20;
console.log(`Hello, my name is ${user} and I am ${age} years old.`);
