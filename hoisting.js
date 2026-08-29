




// STEP 1

// 1
const cube = function(x) {
    return x * x * x;
};


// 2
const fullName = function(first, last) {
    return first + " " + last;
};


// 3
const power = function(base, exp) {
    if (exp === 0) {
        return 1;
    }

    return base * power(base, exp - 1);
};


// 4
const sumCubes = function(numbers) {
    let total = 0;

    for (let i = 0; i < numbers.length; i++) {
        total = total + cube(numbers[i]);
    }

    return total;
};

// STEP 2

// ========================================
// 1.
// Why does this output undefined?
// ========================================

console.log(message);

var message = "Hi there!";

// Answer:
// Variables declared with var are hoisted to the top of their scope
// but only the declaration is hoisted, not the assigned value
// Therefore, message is undefined when console.log() runs



// ========================================
// 2.
// What happens when using let?
// ========================================

console.log(message2);

let message2 = "Hi there!";

// Answer:
// Variables declared with let cannot be accessed before initialization
// Trying to access message2 before its declaration causes a ReferenceError



// ========================================
// 3.
// What happens with this function expression?
// ========================================

console.log(showMessage());

const showMessage = function() {
    return "Hi there!";
};

// Answer:
// This causes a ReferenceError because showMessage is declared with const
// It cannot be accessed before it has been initialized



// ========================================
// 4.
// Why does this function work?
// ========================================

console.log(showMessage2());

function showMessage2() {
    return "Hi there!";
}

// Answer:
// Function declarations are hoisted together with their function body
// Therefore, showMessage2() can be called before its declaration

// STEP 3

// 1.
let values = [10, 20, 30];

for (let i = 0; i < values.length; i++) {
    console.log(values[i]);
}

// 2.
let lastLogin = "1/1/1970";

function welcome(first, last) {
    return `Welcome, ${first} ${last}! You last logged in on ${lastLogin}.`;
}

console.log(welcome("Charlie", "Munger"));
