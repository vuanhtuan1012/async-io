/**
 * @Author: VU Anh Tuan
 * @Date:   2026-08-01 10:04:04
 * @Last Modified by:   VU Anh Tuan
 * @Last Modified time: 2026-08-02 09:32:09
 */

/**
 * Regular function
 */
function regularGreet(name) {
  return `Hello ${name}`;
}
console.log(regularGreet("John"));


/**
 * Arrow functions
 */
// standard version
const ordinaryGreet = (name) => {
  return `Hello ${name}`;
}
console.log(ordinaryGreet("John"));

// implicitly returns a value
const implicitReturn = (name) => `Hello ${name}`;
console.log(implicitReturn("John"));

// single statement in body
const singleStatement = (name) => console.log(`Hello ${name}`);
singleStatement("John");

// single parameter
const singleParameter = name => `Hello ${name}`;
console.log(singleParameter("John"));

// returns an object
const createUser = (name, age) => ({ name, age });
console.log(createUser("Alice", 25));


/**
 * this pointers
 */
// regular function
const regularPerson = {
  name: "John",
  greet: function () { console.log(this.name); }
};
regularPerson.greet();

// arrow function
const arrowPerson = {
  name: "John",
  greet: () => console.log(this.name)
};
arrowPerson.greet();


/**
 * Common use cases of arrow functions
 */
const userIds = [1, 2, 3];

// map()
const doubled = userIds.map(num => num * 2);
console.log(doubled);

// filter()
const even = userIds.filter(num => num % 2 === 0);
console.log(even);

// forEach()
userIds.forEach(num => console.log(num));