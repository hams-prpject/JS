// var - data type

// let userName = 'ali';
// let userAge = 30;
// let userStatus = true;
// let userRole = null;



// Operators 

// condition

const btnEl = document.querySelector("button");
const inpEl = document.querySelector("input");
const scoreEl = document.querySelector(".score");

btnEl.onclick = _ => {
    let grade = +inpEl.value;
    // 10
    if (isFinite(grade)) {
        scoreEl.style.display = "block"
        if (grade >= 90 && grade <= 100) {
            scoreEl.innerText = "ممتاز 🌟"
        } else if (grade >= 80 && grad < 90) {
            scoreEl.innerText = "جيد جداً 👏"
        } else if (grade >= 70) {
            scoreEl.innerText = "جيد 👍"
        } else if (grade >= 60) {
            scoreEl.innerText = "مقبول"
        } else {
            scoreEl.innerText = "راسب 😞"
        }

    } else {
        alert("pls enter correct value!!!!")

    }

    // console.log(grade);
    // console.log(typeof grade);


    // if (grade) {

    // } else {
    //     alert("not enter");
    //     scoreEl.style.display = "none"


    // }




}

// Loop
// function