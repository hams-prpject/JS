// // (Pass by value)  (Number, String, Boolean, null, undefined, BigInt)
// let num1 = 6;
// let num2 = num1;
// num2 += 10
// console.log(num1);
// console.log(num2);

// (Pass by Reference) array - object - Function
// const x = [1, 2];
// const z = [5, 10];
// // const y = x.concat(z)
// // const y = [...x, "aaa", ...z, "ali"]
// // y.push("a")
// console.log(x);
// console.log(y);


// const usernames = ["تفاح", "موز", "برتقال", "عنب"];
// const [val1, val2] = ["تفاح", "موز", "برتقال", "عنب"];



// console.log(val1 , val2);




// --------------------------------
// الفك والنشر (Spread Operator ...)
// تستخدم لنسخ المصفوفات أو دمجها بسهولة دون التأثير على المصفوفة القديمة بالمرجع 

// التفكيك (Destructuring) طريقة سريعة لاستخراج القيم من المصفوفة وتعيينها في متغيرات
// const [one, two, th] = ["HTML", "CSS", "JS" ,"dsfsdf"];
// console.log(one, two, th);


// --------------------------------
const usernames = [
    "aaaaawaaaaa", "pixel_guru", "code_ninja", "luna_eclipse", "tech_viking",
    "shadow_coder", "alpha_fox", "quantum_bytes", "glitch_ghost", "sonic_wave", "shadow_coder"
];
const num = [2, 5, 10];

// console.log(num.reduce((item, res) => res * item));



// console.log(usernames.find(item => item.length == 10));
// console.log(usernames.findIndex(item => item.length == 10));


// console.log(num.sort());
// console.log(num.filter(num => num > 10));
// console.log(
//     num.sort(
//         (a, b) => a - b
//     )
// );
// console.log(num.sort((a, b) => b - a));

// console.log(usernames.reverse());
// console.log(usernames.filter(item => item === "shadow_coder"));
// console.log(usernames.sort());
// console.log(usernames.indexOf("shadow_coder"));
// console.log(usernames.lastIndexOf("shadow_coder"));
// console.log(usernames.includes("shadow_coder"));
// console.log(usernames.every(item => item.length > 10));
// console.log(usernames.some(item => item.length > 10));


// دوال لا تعدل الأصل وتنتج مصفوفة جديدة ( filter - reduce )
// دوال البحث والتحقق (Search Methods) - (indexOf - includes- find - findIndex)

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
