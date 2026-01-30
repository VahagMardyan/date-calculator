const get_button = document.getElementById('get-difference-btn');
const today_buttons = document.getElementsByClassName('set-today-btn');

today_buttons[0].addEventListener('click', ()=> {
    const today = new Date().toISOString().split("T")[0];
    document.getElementById("first-date").value = today;
});

today_buttons[1].addEventListener('click', ()=> {
    const today = new Date().toISOString().split("T")[0];
    document.getElementById("second-date").value = today;
});

const getDifference = () => {
    const first_val = document.getElementById('first-date').value;
    const second_val = document.getElementById('second-date').value;
    const result = document.getElementById('result');
    
    if (!first_val || !second_val) {
        result.value = "Please select both dates.";
        return;
    }

    let d1 = new Date(first_val);
    let d2 = new Date(second_val);

    if (d1 < d2) [d1, d2] = [d2, d1];

    const diffInMs = d1 - d2;
    const totalDays = Math.round(diffInMs / (1000 * 60 * 60 * 24));

    let years = d1.getFullYear() - d2.getFullYear();
    let months = d1.getMonth() - d2.getMonth();
    let days = d1.getDate() - d2.getDate();

    if (days < 0) {
        months--;
        let lastMonth = new Date(d1.getFullYear(), d1.getMonth(), 0);
        days += lastMonth.getDate();
    }
    if (months < 0) {
        years--;
        months += 12;
    }

    let weeks = Math.round(days / 7);
    let remainingDays = days % 7;

    let parts = [];
    if (years > 0) parts.push(`${years} year${years !== 1 ? 's' : ''}`);
    if (months > 0) parts.push(`${months} month${months !== 1 ? 's' : ''}`);
    if (weeks > 0) parts.push(`${weeks} week${weeks !== 1 ? 's' : ''}`);
    if (remainingDays > 0) parts.push(`${remainingDays} day${remainingDays !== 1 ? 's' : ''}`);

    let breakdown = parts.join(', ');
    
    if (totalDays === 0) {
        result.value = "The same dates.";
    } else {
        result.value = `${breakdown} (Total: ${totalDays} day${totalDays > 1 ? "s" : ""})`;
    }
}

get_button.addEventListener('click', getDifference);
document.addEventListener('keyup',(event) => {
    event.key === "Enter" ? getDifference() : null;
});