// Part 1 Exercises (use Copilot inline suggestions)

// Exercise 1: Comment-Driven Development
// Function to calculate the factorial of a number
const factorial = (n) => {
    // Base case: if n is 0 or 1, return 1
    if (n === 0 || n === 1) {
        return 1;
    }
    // Recursive case: n! = n * (n - 1)!
    return n * factorial(n - 1);
}

// Exercise 2: Array Operations
const numbers = [1, 2, 3, 4, 5];

// Filter even numbers
const getEvenNumbers = numbers.filter(num => num % 2 === 0);

// Map to square the numbers
const squaredNumbers = numbers.map(num => num * num);

// Reduce to sum the numbers
const sumOfNumbers = numbers.reduce((acc, num) => acc + num, 0);


// Exercise 3: Function from Signature
// Type this on a new line and press Enter:
// function reverseString(str)


// Exercise 4: Process User Data 