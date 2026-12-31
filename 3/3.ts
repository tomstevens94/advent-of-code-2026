import { readFileSync } from 'fs';
const input = readFileSync('3/input.txt', 'utf8');

const grid = input.split('\n').map(row => row.split(''))

// const checked = new Set()
let count = 0
grid.forEach((row, y) => row.forEach((cell, x) => {
  if (cell !== '#' || y === grid.length - 1 || x === row.length - 1) {
    return
  }
  
  let maxWidth =row.length - x
  let maxHeight = grid.length - y
  let maxSize = Math.min(maxWidth, maxHeight)
  
  for (let size = 1; size <= maxSize - 1; size++) {
    const corners = [
      grid[y][x + size],
      grid[y + size][x + size],
      grid[y + size][x]
    ]

    if (corners.every(e => e === '#')) count++
  }
}))

console.log(count)