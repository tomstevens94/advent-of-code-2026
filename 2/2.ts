import { readFileSync } from 'fs';
const input = readFileSync('2/input.txt', 'utf8');

let currentDistance = 0
let currentChar = 'r'

const charIndexes: Record<string, number> = {
  'r': 0,
  'o': 1,
  'y': 2,
  'g': 3,
  'b': 4,
  'v': 5
}

// // Part 1
// input.split('').forEach((char, i) => {
//   const currentIndex = charIndexes[currentChar]
//   const charIndex = charIndexes[char]

//   const distance = charIndex - currentIndex
//   const resolvedDistance = distance <= 0 ? distance + 6 : distance

//   currentDistance += resolvedDistance
//   currentChar = char
// })
// console.log(currentDistance)

const charsByIndex = Object.keys(charIndexes)
const completedInstructions = 0
let remainingInput = input
let count = 0

// Part 2
while (remainingInput.length > 0 && count <= 20) {
  // console.log('sdfs')
  const currentIndex = charIndexes[currentChar]
  const charsAhead = charsByIndex.slice(currentIndex + 1)
  const charsBehind = charsByIndex.slice(0, currentIndex + 1)


  // All chars ordered by preference
  const charsByRank = [...charsAhead, ...charsBehind].reverse()
  const availableCharacter = charsByRank.find(e => remainingInput.includes(e))

  if (!availableCharacter || !(availableCharacter in charIndexes)) {
    console.log('ERROR')
    break
  }

  console.log(charsBehind, currentChar, charsByRank)
  const availableIndex = charIndexes[availableCharacter]
  const distance = ((availableIndex - currentIndex) + 5) % 5 || 6
  if (distance === 3) { 
    console.log(currentChar, currentIndex)
    console.log(charsAhead, charsBehind, charsByRank)
    console.log('---')
  }
  
  currentChar = availableCharacter
  remainingInput = remainingInput.replace(availableCharacter, '')
  currentDistance += distance
}

console.log(currentDistance + 1)