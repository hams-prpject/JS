const printBtn = document.querySelector("#printBtn");
const nameInp = document.querySelector("#empName");
const salaryInp = document.querySelector("#empSalary");
const msgDiv = document.querySelector(".msg");


printBtn.onclick = _ => {
    let name = nameInp.value;
    let salary = +salaryInp.value;

    if (name && salary) {

        if (salary > 0) {
            if (salary >= 2000) {
                msgDiv.style.background = "#0f0"
            } else if (salary >= 1000) {
                msgDiv.style.background = "#f0f"
            } else {
                msgDiv.style.background = "#f00"
            }
            msgDiv.innerHTML =
                "Emp Name is: " + name +
                "<br>Emp Salary" + salary;
        }
        else {
            msgDiv.innerHTML = "Error salay must by big 0";
        }

    } else {
        msgDiv.innerHTML = "plase fill input!!!"
    }

}


