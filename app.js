const birthYear = +prompt('Enter Your Birth Year', 2004);
const userAge = 2025 - birthYear

if (isNaN(birthYear)) {
    console.log('Please enter your year of birth correctly.');
} else if (birthYear > 2025 || userAge > 100) {
    console.log('Please enter your year of birth correctly.');
} else {
    console.log(userAge);
}