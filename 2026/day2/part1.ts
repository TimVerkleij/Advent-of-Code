const input = await Bun.file('./input.txt').text()
const t0 = performance.now()

const dict = {
    r: 0,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5,
}

let currentInstructionIndex = 0
let currentPatternPosition = 0
let totalDistanceTraveled = 0

while (currentInstructionIndex < input.length) {
    const currentInstruction = input[currentInstructionIndex] as 'r' | 'o' | 'y' | 'g' | 'b' | 'v'
    const nextPatternPosition = dict[currentInstruction]
    if (nextPatternPosition <= currentPatternPosition)
        totalDistanceTraveled += nextPatternPosition - currentPatternPosition + 6
    else
        totalDistanceTraveled += nextPatternPosition - currentPatternPosition

    currentPatternPosition = nextPatternPosition
    currentInstructionIndex++
}

console.log((performance.now() - t0).toFixed(3) + ' ms')
console.log(totalDistanceTraveled)