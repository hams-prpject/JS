// (Function Declaration)
// function sayHi() {
//     document.writeln("hi")
// }
// sayHi();

// function sayHiUser(name = "") {
//     document.writeln("hi " + name)
// }
// sayHiUser("ali");



// (Function Expression)
// let print = function sayHi() {
//     document.writeln("hi")
// }
// // print()

// let printName = function sayHiUser(name = "") {
//     document.writeln("hi " + name)
// }
// printName("ali")




// (Function anonymous)
// let print = function () {
//     document.writeln("hi")
// }
// print()

// (Function Arrow)
// let print = _ => {
//     document.writeln("hi")
// }
// print()

// let printName = (name = "") => {
//     document.writeln("hi " + name)
// }
// printName("ali")



let res = (n1 = 0, n2 = 0) => n1 + n2;

console.log(res(10, 5));








