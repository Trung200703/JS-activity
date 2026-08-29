
// 1 Simple function
const sayHelloArrow = () => "Hello, world!";
console.log(sayHelloArrow());

// 2 Simple function
const doubleArrow = x => x * 2;
console.log(doubleArrow(5));

// 3 Simple function
const addArrow = (x, y) => x + y;
console.log(addArrow(5, 3));

// 4 Simple function
const personArrow = {
    name: "Alice",
    sayHi: () => "Hi, " + this.name + "!"
};
console.log(personArrow.sayHi());

// 5 Simple function
const numbers = [1, 2, 3, 4, 5];
const doubled = [];

numbers.forEach(num =>  {doubled.push(num * 2)});
console.log(doubled);
