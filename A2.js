function checkNumber(value) {
    return typeof value === "number";
}

console.log(checkNumber(25));   // true
console.log(checkNumber("25")); // false