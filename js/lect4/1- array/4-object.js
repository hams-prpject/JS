
// object 




const user = {
    'full name': "ali ahmed",
    age: 10,
    staut: true,
    skills: ['html', 'css'],
    printName() {
        return 'hi' + this["full name"]

    }
}

// console.log(user.age);
// console.log(user["full name"]);

console.log(user.age);
console.log(user.printName());












// Array of user objects
const users = [
    { id: 1, name: "Alice", role: "Admin" },
    { id: 2, name: "Bob", role: "User" },
    { id: 3, name: "Charlie", role: "User" }
];




