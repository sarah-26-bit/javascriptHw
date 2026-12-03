# JavaScript Variable Declarations

//var

`var` (Legacy / Function-Scoped): Accessible throughout the entire function in which it is declared (or globally if outside a function). It can be updated and redeclared, and is hoisted with an initial value of undefined, which often leads to accidental bugs. Avoid in modern code.


//example
var count = 1;
count = 2;
var count = 3;

//let

`let` (Block-Scoped & Reassignable): Confined strictly to the { } block (such as an if statement or for loop) where it is defined. It can be reassigned a new value, but cannot be redeclared within the same scope. Use this when a value needs to change.

//example
let score = 10;
score = 15;


//const

`const` (Block-Scoped & Constant): Like let, it is confined to its { } block, but it must be initialized immediately and its binding cannot be reassigned or redeclared. (Note: properties inside a const object or elements in a const array can still be modified.) Use this by default.

//example
const name = "Sam";
// name = "Alex"; // This would cause an error

