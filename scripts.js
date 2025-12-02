function calculateAge() {
  const birthdateInput = document.getElementById("birthdate").value;
  const todayInput = document.getElementById("todayDate").value;
  const errorDiv = document.getElementById("error");
  const resultDiv = document.getElementById("result");

  // Hide previous results
  errorDiv.classList.remove("show");
  resultDiv.classList.remove("show");

  // Check if inputs are empty
  if (!birthdateInput) {
    showError("Please enter your birthdate");
    return;
  }

  if (!todayInput) {
    showError("Please enter today's date");
    return;
  }

  // Parse the birthdate (DD/MM/YYYY)
  const birthParts = birthdateInput.split("/");

  if (birthParts.length !== 3) {
    showError("Please use the format DD/MM/YYYY for birthdate");
    return;
  }

  const birthDay = parseInt(birthParts[0]);
  const birthMonth = parseInt(birthParts[1]);
  const birthYear = parseInt(birthParts[2]);

  // Validate birthdate parts
  if (isNaN(birthDay) || isNaN(birthMonth) || isNaN(birthYear)) {
    showError("Please enter valid numbers for birthdate");
    return;
  }

  // Check if birthdate is valid
  if (!isValidDate(birthDay, birthMonth, birthYear)) {
    showError(
      "Please enter a valid birthdate (e.g., February doesn't have 30 days)"
    );
    return;
  }

  // Parse today's date (DD/MM/YYYY)
  const todayParts = todayInput.split("/");

  if (todayParts.length !== 3) {
    showError("Please use the format DD/MM/YYYY for today's date");
    return;
  }

  const todayDay = parseInt(todayParts[0]);
  const todayMonth = parseInt(todayParts[1]);
  const todayYear = parseInt(todayParts[2]);

  // Validate today's date parts
  if (isNaN(todayDay) || isNaN(todayMonth) || isNaN(todayYear)) {
    showError("Please enter valid numbers for today's date");
    return;
  }

  // Check if today's date is valid
  if (!isValidDate(todayDay, todayMonth, todayYear)) {
    showError(
      "Please enter a valid date for today (e.g., February doesn't have 30 days)"
    );
    return;
  }

  // Create date objects (month is 0-indexed in JavaScript)
  const birthDate = new Date(birthYear, birthMonth - 1, birthDay);
  const today = new Date(todayYear, todayMonth - 1, todayDay);

  // Check if birthdate is after today's date
  if (birthDate > today) {
    showError("Birthdate cannot be after today's date");
    return;
  }

  // Calculate age in years, months, and days
  let ageYears = today.getFullYear() - birthDate.getFullYear();
  let ageMonths = today.getMonth() - birthDate.getMonth();
  let ageDays = today.getDate() - birthDate.getDate();

  // Adjust days if negative
  if (ageDays < 0) {
    ageMonths--;
    // Get days in previous month
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    ageDays += prevMonth.getDate();
  }

  // Adjust months and years if negative
  if (ageMonths < 0) {
    ageYears--;
    ageMonths += 12;
  }

  // Check if today is birthday
  const isBirthday =
    today.getMonth() === birthDate.getMonth() &&
    today.getDate() === birthDate.getDate();

  // Display result
  let ageText = `You are ${ageYears} years`;

  if (ageMonths > 0 || ageDays > 0) {
    ageText += `, ${ageMonths} months`;
    if (ageDays > 0) {
      ageText += `, and ${ageDays} days old! 🎉`;
    } else {
      ageText += ` old! 🎉`;
    }
  } else {
    ageText += ` old! 🎉`;
  }

  document.getElementById("ageDisplay").textContent = ageText;

  if (isBirthday) {
    document.getElementById("detailsDisplay").textContent =
      "🎈 Happy Birthday! 🎈";
  } else {
    document.getElementById(
      "detailsDisplay"
    ).textContent = `Born on ${birthDay}/${birthMonth}/${birthYear}`;
  }

  resultDiv.classList.add("show");
}

function isValidDate(day, month, year) {
  // Check year range (reasonable years)
  if (year < 1900 || year > 2100) return false;

  // Check month range
  if (month < 1 || month > 12) return false;

  // Days in each month
  const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  // Check for leap year and update February days
  if (month === 2 && isLeapYear(year)) {
    daysInMonth[1] = 29;
  }

  // Check day range
  if (day < 1 || day > daysInMonth[month - 1]) return false;

  return true;
}

function isLeapYear(year) {
  // A year is a leap year if:
  // 1. It is divisible by 4 AND not divisible by 100
  // OR
  // 2. It is divisible by 400
  // Examples: 2000 (leap), 2004 (leap), 1900 (not leap), 2100 (not leap)
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function showError(message) {
  const errorDiv = document.getElementById("error");
  errorDiv.textContent = message;
  errorDiv.classList.add("show");
}

// Allow Enter key to calculate
document.getElementById("birthdate").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    calculateAge();
  }
});

document.getElementById("todayDate").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    calculateAge();
  }
});
