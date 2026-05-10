function calculateSalary() {
    let pay = parseFloat(document.getElementById("pay").value);
    let hours = parseFloat(document.getElementById("hours").value);
    let output = document.getElementById("salaryOutput");

    if (isNaN(pay) || isNaN(hours) || pay <= 0 || hours <= 0) {
        output.innerHTML = "Please enter a valid hourly pay and number of hours.";
        output.style.color = "#b91c1c";
        return;
    }

    let weeklyPay = pay * hours;
    let yearlySalary = weeklyPay * 52;
    let salaryMessage = "";

    if (yearlySalary < 30000) {
        salaryMessage = "This salary is on the lower side, so negotiating or looking for more hours may help.";
    } else if (yearlySalary >= 30000 && yearlySalary < 50000) {
        salaryMessage = "This is a decent starting salary depending on expenses and benefits.";
    } else {
        salaryMessage = "This is a strong salary estimate, especially if the job also includes benefits.";
    }

    output.style.color = "#065f46";
    output.innerHTML =
        "Weekly Pay: $" + weeklyPay.toFixed(2) + "<br>" +
        "Estimated Yearly Salary: $" + yearlySalary.toFixed(2) + "<br>" +
        salaryMessage;
}
