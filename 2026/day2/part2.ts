const input = await Bun.file('./input.txt').text()

const dict = {
    r: 0,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5,
}

const instructionCounter = [0, 0, 0, 0, 0, 0]

for (const instruction of input) {
    const index = dict[instruction as 'r' | 'o' | 'y' | 'g' | 'b' | 'v']
    instructionCounter[index]++
}

const totalDistanceTraveled = instructionCounter[0] * 6 + (instructionCounter[5] * 6) + (instructionCounter[4] * 6) + (instructionCounter[3] * 6) + (instructionCounter[2] * 6) + (instructionCounter[1] * 6) - 5

console.log(totalDistanceTraveled)