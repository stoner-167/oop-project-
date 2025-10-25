function checkParity() {
    const number = document.getElementById("numberInput").value;
    const result = document.getElementById("result");

    if (number === "") {
        result.textContent = "⚠ Please enter a number!";
        result.style.color = "red";
        result.style.opacity = 1;
        return;
    }

    if (number % 2 == 0) {
        result.textContent = `✅ ${number} is an Even number`;
        result.style.color = "green";
    } else {
        result.textContent = `⚠ ${number} is an Odd number`;
        result.style.color = "orange";
    }

    // Result fade-in animation
    result.style.opacity = 0;
    setTimeout(() => { result.style.opacity = 1; }, 100);
}
