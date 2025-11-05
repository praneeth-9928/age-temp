document.getElementById("calculate").addEventListener("click", function () {
    const dobInput = document.getElementById("dob").value;
    const todayInput = document.getElementById("today").value;
    const result = document.getElementById("result");

    if (!dobInput || !todayInput) {
        result.textContent = "Please enter both dates.";
        result.style.color = "red";
        return;
    }

    const dob = new Date(dobInput);
    const today = new Date(todayInput);

    if (dob > today) {
        result.textContent = "Invalid dates! Birth date cannot be after today's date.";
        result.style.color = "red";
        return;
    }

    let ageYears = today.getFullYear() - dob.getFullYear();
    let ageMonths = today.getMonth() - dob.getMonth();
    let ageDays = today.getDate() - dob.getDate();

    if (ageDays < 0) {
        ageMonths--;
        const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        ageDays += prevMonth.getDate();
    }

    if (ageMonths < 0) {
        ageYears--;
        ageMonths += 12;
    }
    result.style.color = "black";
    result.textContent = `Your Age: ${ageYears} Years, ${ageMonths} Months, and ${ageDays} Days.`;
});
