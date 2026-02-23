const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question("Enter your name: ", name => {
  readline.question("Enter your age: ", ageInput => {
    const age = Number(ageInput); // convert input to number
    const currentYear = new Date().getFullYear();

    // Compute birth year
    const birthYear = currentYear - age;

    // Compute approximate days lived (ignoring leap years for simplicity)
    const daysLived = age * 365;

    console.log(`Hello ${name}, you are ${age} years old.`);
    console.log(`You were born in ${birthYear}.`);
    console.log(`You have lived approximately ${daysLived} days.`);

    readline.close();
  });
});
