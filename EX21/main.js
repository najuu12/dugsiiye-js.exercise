const numbers = [1, 2, 3, 4, 5];

const result = numbers.reduce((total, num) => {
    return total * num;
});

console.log(result);