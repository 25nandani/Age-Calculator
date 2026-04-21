const button = document.getElementById("calculate");
const birthDate = document.getElementById("birth-date");
const result = document.getElementById("result");
birthDate.max = new Date().toISOString().split("T")[0];
button.addEventListener("click", () => {
    const birth = new Date(birthDate.value);
    const today = new Date();
    let year = today.getFullYear() - birth.getFullYear();
    let month = today.getMonth() - birth.getMonth();
    let day = today.getDate() - birth.getDate();

    if (month < 0) {
        year--;
        month += 12;
    }
    if (day < 0) {
        month--;
        day += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }
    result.textContent = `${year} years , ${month} month , ${day} days`; 
    
})