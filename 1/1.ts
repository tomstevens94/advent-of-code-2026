import { readFileSync } from 'fs';
const input = readFileSync('1/input.txt', 'utf8');

const numbersCount = {}

input.split('\n').forEach(value => {
  if (value in numbersCount) {
    numbersCount[value]++
  } else {
    numbersCount[value] = 1
  }
})

// Part 1
console.log(Object.entries(numbersCount).sort((a, b) => b[1] - a[1]).slice(0, 3).reduce((total, curr) => total * curr[0], 1))

//Part 2
console.log(Object.entries(numbersCount).sort((a, b) => a[1] - b[1]).slice(0, 3).reduce((total, curr) => total * curr[0], 1))
