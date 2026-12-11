let input = await Bun.file('./input.txt').text()
// input = `Seed: abcde
// Password start: 60
// Password length: 8`
const t0 = performance.now()

const [seed, startString, length] = input.split('\n').map(x => x.split(': ')[1])
const start = +startString + 100000000000000

// console.log(start / seed.length - )



// const a = []
// const b = []
// const c = []
// const d = []
// const e = []

// const originalSeed = 'abcde'
// const string = 'abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccdceacbedeacc'


// 5 - 6 - 8 - 11
// 5 + n*n
const initialSize = seed.length
const lenghtAfterNSteps = (steps: number) => {
    return initialSize + steps * (steps + 1) / 2
    // return initialSize + (steps ** 2 / 2) + (steps / 2)
}

const stepCountAtIndex = (index: number) => {
    let steps
    index++

    if (index < initialSize) {
        return 0
    }

    steps = Math.floor(Math.sqrt((index - initialSize) * 2))

    while (lenghtAfterNSteps(steps) < index) {
        steps++
    }
    return steps
}

const originatingIndex = (index: number) => {
    const stepCount = stepCountAtIndex(index)

    if (stepCount === 0)
        return index

    return stepCount + stepCount - (index - lenghtAfterNSteps(stepCount - 1)) - 2
}

let answer = ''
for (let i = start - 1; i < start + +length - 1; i++) {
    let index = i
    while (index > seed.length - 1) {
        index = originatingIndex(index)
    }
    answer += seed[index]
}

// console.log(stepCountAtIndex(11))
// console.log(stepCountAtIndex(12))
// console.log(stepCountAtIndex(13))
// console.log(stepCountAtIndex(14))
// console.log('==========')
// console.log(originatingIndex(11))
// console.log(originatingIndex(originatingIndex(11)))
// console.log('==========')
// console.log(originatingIndex(12))
// console.log(originatingIndex(originatingIndex(12)))
// console.log('==========')
// console.log(originatingIndex(13))
// console.log(originatingIndex(originatingIndex(13)))
// console.log('==========')
// console.log(originatingIndex(14))
// console.log(originatingIndex(originatingIndex(14)))
// console.log('==========')
// console.log(originatingIndex(13))
// console.log(originatingIndex(14))
// console.log(originalSeed[originatingIndex(originatingIndex(11))])
// console.log(originalSeed[originatingIndex(originatingIndex(12))])
// console.log(originalSeed[originatingIndex(originatingIndex(13))])
// console.log(originalSeed[originatingIndex(originatingIndex(14))])

// console.log(lenghtAfterNSteps(1))
// console.log(lenghtAfterNSteps(2))
// console.log(lenghtAfterNSteps(3))


// for (let i = 0; i < string.length; i++) {
//     if (string[i] === 'a')
//         a.push(i)
//     // a.push(i % (originalSeed.length))

//     if (string[i] === 'b')
//         b.push(i)
//     // b.push(i % (originalSeed.length))

//     if (string[i] === 'c')
//         c.push(i)
//     // c.push(i % (originalSeed.length))

//     if (string[i] === 'd')
//         d.push(i)
//     // d.push(i % (originalSeed.length))

//     if (string[i] === 'e')
//         e.push(i)
//     // e.push(i % (originalSeed.length))

// }

// console.log(a)
// console.log(b)
// console.log(c)
// console.log(d)
// console.log(e)
console.log(answer)
console.log(seed.slice(+start - 1, +start + +length - 1))

console.log((performance.now() - t0).toFixed(3) + ' ms')
