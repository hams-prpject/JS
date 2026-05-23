
//  JavaScript Array
// Literal

// const numArr = [0, 2, 4, 6, 8]
// const newArr = numArr.slice(0, 3)
// const newArr = numArr.map(x => x + 2)
// console.log(newArr);

// const usernames = [
//     "cyber_knight", "pixel_guru", "code_ninja", "luna_eclipse", "tech_viking",
//     "shadow_coder", "alpha_fox", "quantum_bytes", "glitch_ghost", "sonic_wave"
// ];

// let x = usernames.forEach(element => {
//     console.log(element + "$$");

// });
// let newArr = usernames.map(element => {
//     return (element.toLocaleUpperCase())

// });

// console.log(newArr);

// const list = document.querySelector("ul")
// let content = ""
// usernames.forEach(element => {
//     // content += `<li>${element}</li>`
//     content += `<input type='text' disabled value=${element}> <br>`

// });
// list.innerHTML = content


// for (let index = 0; index < usernames.length; index++) {
//     console.log(usernames[index]);
// }

// for (const key in usernames) {
//     console.log(+key+1 + " - " + usernames[key]);
// }
// for (const element of usernames) {
//     console.log(element);
// }
// length
// looping (for/while - for in - for of)
// const usernames = [
//     "aaaaa", "bbbb", "ccc", "luna_eclipse", "tech_viking",
//     "shadow_coder", "alpha_fox", "quantum_bytes", "glitch_ghost", "sonic_wave"
// ];
// // usernames.push("ali", 'omer')
// // usernames.pop()

// // usernames.unshift("ali ", 'omer')
// // usernames.shift()
// let date = [1, 2, 3, 4, 5, 6]

// let x = usernames.splice(0, 0, ...date)
// console.log(x);
// console.log(usernames);


// دوال لا تعدل الأصل وتنتج مصفوفة جديدة (  filter - reduce - slice)
// دوال البحث والتحقق (Search Methods) - (indexOf - includes- find - findIndex)

// الفك والنشر (Spread Operator ...)
// تستخدم لنسخ المصفوفات أو دمجها بسهولة دون التأثير على المصفوفة القديمة بالمرجع 

// التفكيك (Destructuring) طريقة سريعة لاستخراج القيم من المصفوفة وتعيينها في متغيرات
// const [first, second] = ["HTML", "CSS", "JS"];
// console.log(first);

// تمرير البيانات بالمرجع (Pass by Reference)
// const a = [1, 2];
// const b = a;
// b.push(3);
// console.log(a);


const usernames = [
    "aaaaa", "bbbb", "ccc", "luna_eclipse", "tech_viking",
    "shadow_coder", "alpha_fox", "quantum_bytes", "glitch_ghost", "sonic_wave"
];

// usernames.splice(4, 1)
//--------  CRUD Operations العمليات الاساسية  --------//
// 1- add (data_wizard) in end arr
// 2- add (mah_88) in start arr
// 3- remove last item in end arr
// 4- remove first item in start arr
// 5- remove five item in start arr -->
// 6- change (tech_viking) to (viking_king) ---> using find index

// 7- print all item in array into ul list element
// 8- print five item in array into h2  element

//--------  (Search & Check)   البحث والتحقق   --------//
// 9- find index item (alpha_fox)  --> using indexof()
// 10- has (admin) item in array ? fun return( true or false) --> inclued
// 11- search frist user start chart (s) --> using find fun and startWith("s")


//--------   (Filter & Transform) الفلترة والتحويل --------//
// 12- Create a new array the usernames are longer than 10 characters --> using filter
// 13- Create a new array name shouting_users convert name to upperCase --> using map
// 14- Extract the first three usernames from the username array --> using Slice


//-------- (Sorting & Formatting) الترتيب والتنسيق  --------//
// 15- sort array form a to z
// 16- reverse array (form last to first)
// 17- Convert the array to a text string and separate the names by placing | using 
// 18 - Calculate  total number of characters for all names in the array -->  using reduce 
